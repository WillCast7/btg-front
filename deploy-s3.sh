
#!/bin/bash
BUCKET_NAME="nombre-de-tu-bucket"

ng build --configuration=production
aws s3 sync dist/browser/ s3://$BUCKET_NAME/ --delete
echo "Desplegado en: http://$BUCKET_NAME.s3-website-us-east-1.amazonaws.com"