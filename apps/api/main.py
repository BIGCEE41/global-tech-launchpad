import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes import admin, auth, certificates, paths, payments, progress

app = FastAPI(
    title="Global Tech Launchpad API"
)

# The Next.js frontend calls the API from the browser, so allow its origin.
# WEB_ORIGIN defaults to the local dev server; set it to the deployed
# frontend URL when the API runs anywhere else.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("WEB_ORIGIN", "http://localhost:3000")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(paths.router, prefix="/paths", tags=["paths"])
app.include_router(progress.router, prefix="/progress", tags=["progress"])
app.include_router(certificates.router, prefix="/certificates", tags=["certificates"])
app.include_router(payments.router, prefix="/payments", tags=["payments"])
app.include_router(admin.router, prefix="/admin", tags=["admin"])

@app.get("/")
def root():
    return {
        "message": "Global Tech Launchpad API"
    }

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }
