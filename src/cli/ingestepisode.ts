#!/usr/bin/node

import ComputerChroniclesEpisodeDb from "../ComputerChroniclesEpisodeDb";
import { ComputerChroniclesEpisodeMetadata } from "../ComputerChroniclesEpisodeMetadata";
import { connectToDatabase } from "../connectToDatabase";

const newEpisode: ComputerChroniclesEpisodeMetadata =
{
  "airingDate": "",
  "productionDate": "",
  "episodeNumber": 327,
  "isReRun": true,
  "reRunOf": null,
  "status": "unknown",
  "randomAccess": null,
  "randomAccessHost": null,
  "editedBy": "karpour",
  "iaIdentifier": null
};
async function main() {
  const db = await connectToDatabase();
  const episodeDb = new ComputerChroniclesEpisodeDb(db);
  let result = await episodeDb.insertEpisode(newEpisode);
  
  console.log(result);
}

main();