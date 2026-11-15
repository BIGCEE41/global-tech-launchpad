"""Payment routes: Stripe Checkout (test mode).

With STRIPE_SECRET_KEY set, creates a real Stripe Checkout session.
Without it, returns demo mode so the frontend can show a clear message
instead of crashing.

Re-wired to Chauncey's exact schema (models/models.py): Payment has
amount / plan / stripe_id only — no stripe_session_id, amount_cents,
currency, status or created_at. Prices match the repo pricing tiers
(Free $0, Pro $29/mo, Elite $99/mo, Lifetime $499 one-time); the old
$17 Pro price predated those tiers and is not used any more.
"""

import os

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database import get_db
from models import Payment, User
from routes.auth import get_current_user

router = APIRouter()

STRIPE_SECRET_KEY = os.getenv("STRIPE_SECRET_KEY", "")

# Plan prices in cents, matching apps/web/components/Pricing.tsx.
PRICES_CENTS = {
    "pro": 2900,       # $29/month
    "elite": 9900,     # $99/month
    "lifetime": 49900,  # $499 one-time
}


class CheckoutRequest(BaseModel):
    plan: str = "pro"


@router.post("/checkout")
def create_checkout(
    payload: CheckoutRequest,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    if payload.plan not in PRICES_CENTS:
        raise HTTPException(
            status_code=400,
            detail=f"Unknown plan '{payload.plan}' — expected one of: {', '.join(PRICES_CENTS)}",
        )
    if not STRIPE_SECRET_KEY:
        return {
            "demo_mode": True,
            "message": (
                "Stripe is not configured (STRIPE_SECRET_KEY missing). "
                "Set a test key (sk_test_...) on the API to enable live checkout."
            ),
        }

    import stripe

    stripe.api_key = STRIPE_SECRET_KEY
    is_lifetime = payload.plan == "lifetime"
    session = stripe.checkout.Session.create(
        mode="payment" if is_lifetime else "subscription",
        line_items=[
            {
                "price_data": {
                    "currency": "usd",
                    "unit_amount": PRICES_CENTS[payload.plan],
                    **({} if is_lifetime else {"recurring": {"interval": "month"}}),
                    "product_data": {"name": f"Global Tech Launchpad {payload.plan.title()}"},
                },
                "quantity": 1,
            }
        ],
        success_url=os.getenv("WEB_ORIGIN", "http://localhost:3000") + "/dashboard?checkout=success",
        cancel_url=os.getenv("WEB_ORIGIN", "http://localhost:3000") + "/pricing?checkout=cancelled",
        metadata={"user_id": str(user.id), "plan": payload.plan},
    )
    db.add(
        Payment(
            user_id=user.id,
            amount=PRICES_CENTS[payload.plan],
            plan=payload.plan,
            stripe_id=session.id,
        )
    )
    db.commit()
    return {"checkout_url": session.url, "session_id": session.id}
