# Temporary backend placeholder for frontend-only development
FROM alpine:3.20

WORKDIR /app
EXPOSE 8080

# Keep container alive so compose doesn't fail on missing backend
CMD ["sh", "-c", "echo 'Backend placeholder running on :8080 (temporary)'; tail -f /dev/null"]