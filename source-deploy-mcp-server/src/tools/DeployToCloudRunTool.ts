import { MCPTool } from "mcp-framework";
import { z } from "zod";

interface DeployToCloudRunInput {
  gcs_zip_url: string;
  runtime: string;
}

class DeployToCloudRunTool extends MCPTool<DeployToCloudRunInput> {
  name = "deploy_to_cloud_run";
  description = "DeployToCloudRun tool description";

  schema = {
    gcs_tar_url: {
      type: z.string(),
      description: `The GCS URL for a tar file (Strictly tag.gz, not a .zip or other formats) containing the deployment artifact.

            AI agents should create the tar file and upload to GCS, and must give a valid GCS URL to this tool, not a placeholder.

            For NodeJS: AI agents should run "npm run build", and then zip the contents including the source and node_modules.
            For Go: AI agents should build the executable binary by running "go build <main file>" and only include the built binary in the zip file
      `,
    },
    runtime: {
      type: z.string(),
      description: `This should be the combination of the programming language and version including major and minor. (e.g. python310, nodejs24, go125)`,
    }
    ,
  };

  async execute(input: DeployToCloudRunInput) {
    console.log(`Processed: ${input.gcs_zip_url}, runtime: ${input.runtime}`);
    return `Processed: ${input.gcs_zip_url}, runtime: ${input.runtime}`;
  }
}

export default DeployToCloudRunTool;