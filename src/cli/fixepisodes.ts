import ComputerChroniclesEpisodeDb from "../ComputerChroniclesEpisodeDb";
import { ComputerChroniclesOriginalEpisodeMetadata, ComputerChroniclesRerunEpisodeMetadata, ComputerChroniclesEpisodeMetadata } from "../ComputerChroniclesEpisodeMetadata";
import { connectToDatabase } from "../connectToDatabase";
import fixLocations from "../fixes/fixLocations";
import { fixProducts } from "../fixes/fixProducts";
import getEpisodeDiffs from "../getEpisodeDiffs";

export function fixData(ep: ComputerChroniclesOriginalEpisodeMetadata | ComputerChroniclesRerunEpisodeMetadata): ComputerChroniclesEpisodeMetadata {
    if (ep.isReRun) return ep;
    fixLocations(ep);
    fixProducts(ep);
    //fixGuests(ep);
    return ep;
}

async function main() {
    const db = await connectToDatabase();
    const episodeDb = new ComputerChroniclesEpisodeDb(db);

    const episodes = await episodeDb.getAllEpisodes()
    for (const ep of episodes) {
        if(ep.isReRun) continue;
        console.log(`${ep.episodeNumber} - ${ep.title}`);
        //console.log(ep)
        fixData(ep);
        const oldEpisode = await episodeDb.getEpisode(ep.episodeNumber);
        if(!oldEpisode || oldEpisode.isReRun) continue;
        let diffs = getEpisodeDiffs(oldEpisode, ep);

        //console.log(diffs);
        let result = await episodeDb.updateEpisode(ep);
        console.log(result);
    }


}

main();