const fs = require("fs").promises;
const path = require("path");
const { v1: uuidv1 } = require("uuid");

async function commitRepo(commitMessage) {
    const repoPath = path.resolve(process.cwd(), ".riteshGit");
    const stagedPath = path.join(repoPath, "staging");
    const commitPath = path.join(repoPath, "commits");
    console.log("Adding the file");
    try {
        const commitID = uuidv1();
        const commitDir = path.join(commitPath, commitID);
        await fs.mkdir(commitDir, { recursive: true });
        const files = await fs.readdir(stagedPath);
        for (const file of files) {
            await fs.copyFile(path.join(stagedPath, file), path.join(commitDir, file));
        }

        await fs.writeFile(path.join(commitDir,"commit.json"),JSON.stringify({commitMessage,date: new Date().toISOString()})
    );
    console.log(`Commit ${commitID} created with message :${commitMessage}`);
    } catch (err) {
        console.error(`during commit the error: ${err}`);
    }
}
module.exports = { commitRepo };