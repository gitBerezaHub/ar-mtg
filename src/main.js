(() => {
    const string = `
    4x Blood Tribute
    4x Crypt Ghast
    4x Dark Ritual
    2x Defiant Bloodlord
    4x Demonic Tutor
    3x Guul Draz Vampire 
    2x Liliana Vess
    2x Maralen of the Mornsong
    4x Nirkana Revenant
    2x Ob Nixilis, Unshackled
    3x Quag Vampires 
    4x Sanguine Bond 
    4x Sol Ring
    2x Sorin Markov
    16x Swamp
    `

    const app = document.getElementById('app');
    const deck = parseDeckList(string)
    for (let i = 0; i < deck.length; i++) {
        fetch(`https://api.scryfall.com/cards/search?order=cmc&q=!%22${deck[i].name}%22`)
            .then(res => {
                if (!res.ok) throw new Error('Error fetching card ' + res.status)
                return res.json()
            })
            .then(data => {
                for (let j = 0; j < deck[i].count; j++) {
                    const img = document.createElement('img');
                    img.src = data.data[0].image_uris.border_crop;
                    app.appendChild(img);
                }
            })
            .catch(error => console.log(error));
    }

    function parseDeckList(str) {
        return str
            .trim()
            .split("\n") // делим по строкам
            .map(line => {
                const match = line.trim().match(/^(\d+)x\s+(.+)$/);
                if (!match) return null;
                return {
                    count: Number(match[1]),
                    name: match[2].trim()
                };
            })
            .filter(Boolean); // убираем null
    }

})()