const AWS = require("aws-sdk");

AWS.config.update({region:"ap-south-1"});

const s3 = new (require('aws-sdk')).S3({
   accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION
});
// 
const S3_BUCKET = process.env.AWS_BUCKET_NAME;

module.exports = {s3,S3_BUCKET};

