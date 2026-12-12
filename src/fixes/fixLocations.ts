/** Fix faulty addresses in episodes */


import { ComputerChroniclesOriginalEpisodeMetadata, ComputerChroniclesLocation } from "../ComputerChroniclesEpisodeMetadata.js";
import { fixCompanyName } from "./fixCompanyName";

const addressreplacements: Record<string, string> = {
    " 22 S Williams St, Dayton, OH 45402, United States": "22 S Williams St, Dayton, OH 45402, United States",
    " 31285 San Clemente Street, Hayward, California": "31285 San Clemente Street, Hayward, California",
    " 790A Brannan St., San Francisco, CA 94103, USA": "790A Brannan St., San Francisco, CA 94103, USA",
    " Las Vegas Convention Center, 3155 S Paradise Rd, Las Vegas, NV 89109, USA": "Las Vegas Convention Center, 3150 Paradise Rd, Las Vegas, NV 89109, United States",
    " One Sansome Street, San Francisco, CA 94104": "One Sansome Street, San Francisco, CA 94104",
    "164 Northern Ave., Boston, MA, USA": "164 Northern Ave, Boston, MA 02210, USA",
    "450 Jane Stanford Way Stanford, CA 94305–2004": "450 Jane Stanford Way, Stanford, CA 94305, United States",
    "Campanile Way, Berkeley,  California 94720": "Campanile Way, Berkeley, California 94720, USA",
    "Las Vegas Convention Center, 3161 S Paradise Rd, Las Vegas, NV 89109, USA": "Las Vegas Convention Center, 3150 Paradise Rd, Las Vegas, NV 89109, United States",
    "Las Vegas Convention Center, Nevada": "Las Vegas Convention Center, 3150 Paradise Rd, Las Vegas, NV 89109, United States",
    "The Ritz-Carlton, One Ritz Carlton Dr, Dana Point, CA 92629, United States": "The Ritz-Carlton Laguna Niguel, One Ritz Carlton Dr, Dana Point, CA 92629, United States",
    "Wright-Patterson AFB, Ohio, USA": "Wright-Patterson Air Force Base, Bath Township, Greene County, Ohio, 45433, USA",
    "Maritim proArte Hotel Berlin, Friedrichstraße 151, Dorotheenstraße 65, 10117 Berlin, Germany": "Maritim proArte Hotel Berlin, Friedrichstraße 151, 10117 Berlin, Germany",
    "12341 San Mateo Road - Half Moon Bay, CA 94019, USA": "12341 San Mateo Road, Half Moon Bay, San Mateo, CA 94019, United States",
    "2 Fifer Avenue, Corte Madera, C 94925, United States": "2 Fifer Avenue, Corte Madera, CA 94925, United States",
    "300 3rd Street, Suite 316, San Francisco, CA 94107, USA": "300 3rd Street, San Francisco, CA 94107, USA",
    "303 2nd Street, Suite 900, San Francisco, CA 94107, USA": "303 2nd Street, San Francisco, CA 94107, USA",
    "340 Townsend Street, Suite 5-106. San Francisco, CA 94107": "340 Townsend Street, San Francisco, CA 94107",
    "22 4th St, Fl 9, San Francisco, CA 94103, USA": "22 4th St, San Francisco, CA 94103, USA",
    "4431 Nuhou St, Lihue, HI 96766, United States": "Chiefess Kamakahelei Middle School, Kaneka Street, Puhi, Hawaii 96715, United States",
    "80 South Bridge, Edinburgh EH1 1HN, United Kingdom": "85, South Bridge, Abbeyhill, Old Town, City of Edinburgh, Scotland, EH1 1HN, United Kingdom",
    "Pilmour House, Old Guardbridge Road, St Andrews KY16 9SF, United Kingdom": "3-5 Gibson Pl, St Andrews KY16 9JE, United Kingdom",
    "Hong Kong, Central, Connaught Pl, 8號交易廣場": "8 Connaught Place, Central, Hong Kong",
    "10 Puerta del Sol, Barrio de los Austrias, Sol, Centro, Madrid, 28013, Spai": "10 Puerta del Sol, Barrio de los Austrias, Sol, Centro, Madrid, 28013, Spain",
    "10 S Almaden Blvd Fl 9, San Jose, CA 95113, USA": "10 S Almaden Blvd, San Jose, CA 95113, USA",
    "1644-1706 The Embarcadero N, San Francisco, CA 94133, USA": "1644 The Embarcadero N, San Francisco, CA 94133, USA",
    "2001 McDonnell Boulevard, Santa Clara, CA 95054": "5301 Stevens Creek Blvd, Santa Clara, CA 95051",
    "4159 El Camino Way STE B, Palo Alto, CA 94306, United States": "4159 El Camino Way, Palo Alto, CA 94306, USA",
    "4663-4600 McKinney Ct, Park City, UT 84098, USA": "4663 McKinney Ct, Park City, UT 84098, USA",
    "801 N. First St,. #600, San Jose, CA 95110": "801 N. First St, San Jose, CA 95110",
    "901 Marshall Street, Menlo Park, CA 94025": "2550 Garcia Avenue, Mountain View, CA 94043",
    "926 J St #1400, Sacramento, CA 95814, USA": "926 J St, Sacramento, CA 95814, USA",
    "Cabo da Roca, Estrada do Cabo da Roca s/n, 2705-001 Colares, Portugal": "Cabo da Roca, Estrada do Cabo da Roca s/n, 2705-001 Colares, Portugal",
    "Carrer de Circumval·lació Tram Dos, 6, 08039 Barcelona, Spain": "Carrer de Circumval·lació Tram Dos, 6, 08039 Barcelona, Spain",
    "Chiefess Kamakahelei Middle School, Kaneka Street, Puhi, Hawaii 96715, United States": "Chiefess Kamakahelei Middle School, Kaneka Street, Puhi, Hawaii 96715, United States",
};

const venueNames = [
    "Bayside Expo Center",
    "Boston World Trade Center",
    "Century Plaza Hotel",
    "Civic Center Theater",
    "Colonial Park Mall",
    "George R. Moscone Center",
    "Hara Conference and Exhibition Center",
    "Harumi Exhibition Center",
    "Hawaii Volcanoes National Park",
    "Hilton Prague",
    "Hilton Praha",
    "Hotel Estoril Sol",
    "Hotel Princesa Sofia",
    "Jacob K. Javits Convention Center",
    "Las Vegas Convention Center",
    "Los Angeles Convention Center",
    "Maritim proArte Hotel Berlin",
    "McCormick Place",
    "Meliá Castilla",
    "Monte Carlo Grand Hotel",
    "Moscone Center",
    "San Jose Civic Auditorium",
    "San Jose Convention Center",
    "San Jose McEnery Convention Center",
    "Sheraton Roma",
    "Sheraton San Diego Hotel & Marina",
    "Santa Clara Convention Center",
    "Shoreham Hotel",
    "The Ritz-Carlton",
    "The Ritz-Carlton Laguna Niguel",
    "Westin Mission Hills Resort",
    "Makuhari Messe",
    "Brooks Hall",
    "Tsukuba EXPO Center",
    "3Com Park",
    "Limn Gallery",
    "Apple R&D Campus",
    "Fira de Barcelona",
];

export function fixLocations(ep: ComputerChroniclesOriginalEpisodeMetadata) {
    for (let location of ep.locations) {
        fixLocation(location);
    }
    return ep;
}

function fixLocation(location: ComputerChroniclesLocation) {
    location.name = fixCompanyName(location.name);

    if (location.location) {
        location.location = location.location.trim();
        if (location.location.includes("Paradise Rd, Las Vegas")) location.location = "Las Vegas Convention Center, 3150 Paradise Rd, Las Vegas, NV 89109, United States";
        let r = addressreplacements[location.location];
        if (r) {
            //console.error(`Replaced "${location.location}" with "${r}"`);
            location.location = r;
        }


        for (let v of venueNames) {
            if (location.location.startsWith(`${v}, `)) {
                //console.log(location);
                r = location.location.replace(`${v}, `, "");
                location.event = fixCompanyName(location.name);
                location.name = fixCompanyName(v);
                location.location = r;
                //console.log(location);
                //console.log("------");

            }
        }
    }
}

export default fixLocations;