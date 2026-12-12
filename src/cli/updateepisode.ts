#!/usr/bin/node

import ComputerChroniclesEpisodeDb from "../ComputerChroniclesEpisodeDb";
import { ComputerChroniclesEpisodeMetadata } from "../ComputerChroniclesEpisodeMetadata";
import { connectToDatabase } from "../connectToDatabase";

const newEpisode: ComputerChroniclesEpisodeMetadata =
{
  "airingDate": "2000-11-07",
  "episodeNumber": 1808,
  "isReRun": true,
  "reRunOf": 1534,
  "status": "unknown",
  "randomAccess": null,
  "randomAccessHost": null,
  "iaIdentifier": null,
  "originalUrl": "http://web.archive.org/web/20020609000000/http://computerchronicles.org/episodes/1808.asp",
  productionDate: ""
};
async function main() {
  const db = await connectToDatabase();
  const episodeDb = new ComputerChroniclesEpisodeDb(db);
  let result = await episodeDb.updateEpisode(newEpisode, true);

  console.log(result);
}

main();