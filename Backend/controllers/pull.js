const fs = require("fs").promises;
const path = require("path");
const { s3, S3_BUCKET } = require("../config/aws-config");

async function pullRepo() {
    const repoPath = path.resolve(process.cwd(), ".riteshGit");

    try {
        const data = await s3
            .listObjectsV2({ Bucket: S3_BUCKET, Prefix: "commit/" })
            .promise();

        const objects = data.Contents;

        for (const object of objects) {
            const key = object.Key;

            const params = {
                Bucket: S3_BUCKET,
                Key: key,
            };

            const fileContent = await s3.getObject(params).promise();

            const filePath = path.join(repoPath, key);

            await fs.mkdir(path.dirname(filePath), { recursive: true });
            await fs.writeFile(filePath, fileContent.Body);

            console.log(`Pulled: ${key} 📥`);
        }

        console.log("All files pulled successfully 🚀");
    } catch (err) {
        console.error("unable to pull: ", err);
    }
}
module.exports = { pullRepo };
