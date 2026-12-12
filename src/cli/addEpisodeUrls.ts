#!/usr/bin/node

import fs from "fs";
import Parser from "csv-parse";
import { ReadStream } from "fs";
import ComputerChroniclesEpisodeDb from "../ComputerChroniclesEpisodeDb";
import { connectToDatabase } from "../connectToDatabase";


export async function* ComputerChroniclesCsvItemGenerator(fileStream: ReadStream): AsyncGenerator<[episodeNumber: number, url: string]> {
    let csvStream = fileStream.pipe(Parser({
        bom: true,
        // columns: true
    }));

    for await (let episode of csvStream) {
        try {
            yield [parseInt(episode[0]), episode[1]];
        } catch (err) {
            //console.error(item);
            throw err;
        }
    }
}

function readComputerChroniclesCsvUrlsFile(file: string): AsyncGenerator<[episodeNumber: number, url: string]> {
    if (!fs.existsSync(file)) throw new Error(`Can't access file "${file}"`);
    const fileReadStream = fs.createReadStream(file);
    return ComputerChroniclesCsvItemGenerator(fileReadStream);
}


async function main() {
    if (process.argv.length != 3) {
        console.error(`Usage: ${process.argv[0]} ${process.argv[1]} <path-to-csv>`);
        process.exit(1);
    }

    const filePath = process.argv[2];

    const generator = readComputerChroniclesCsvUrlsFile(filePath);

    const db = await connectToDatabase();
    const episodeDb = new ComputerChroniclesEpisodeDb(db);

    for await (let [episodeNumber, url] of generator) {
        const ep = await episodeDb.getEpisode(episodeNumber);
        if (!ep) {
            console.error(`Episode ${episodeNumber} does not exist`);
            continue;
        }
        ep.originalUrl = url;
        console.log(`${episodeNumber}: ${url}`);
        let result = await episodeDb.updateEpisode(ep);
        if (result.episodeWasUpdated) {
            console.log(result.changes.join("\n"));
        } else {
            console.log("No updates");
        }

    }

    process.exit(0);

}

main();