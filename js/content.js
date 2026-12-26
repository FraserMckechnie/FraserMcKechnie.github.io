/*
  All site content lives here.    To add a trip report or a painting,
  copy one of the entries below, change the text, and point "image"
  at a file in the images/ folder.

  The trip reports are DRAFTS mocked up from Fraser's UKC article,
  photo captions and logbook highlights. Facts (routes, grades, dates,
  partners) come from UKC; the connecting prose is placeholder for
  Fraser to rewrite in his own words.
  Photos in images/fraser/ are his; images/climbing/ and
  images/paintings/ holds his paintings.
*/

const SITE = {
  name: "Fraser McKechnie",
  tagline: "Hi, I’m Fraser.",
  intro: "I climb, run and paint in Scotland and abroad.",
  heroImage: "images/climbing/winter-lead.jpg",
  heroCaption: "",
  aboutImage: "images/climbing/forest-boulder.jpg",
  about: ["I've been running all my life, climbing since 2021 and painting since 2025. Climbing first came into my life through my brother, who got me into outdoor bouldering on a trip to the Lake District and I've been obsessed ever since. Nowadays I'm into all disciplines - trad, winter, alpine and of course bouldering. This blog exists as a way of documenting my climbing trips in a longer form, more personal way than traditional social media.", "I began painting during a teaching placement in the North East of France where I was far from the mountains. Painting became a way to reconnect to the landscapes I missed and recount memories shivering on hilltops and belay ledges. Despite living a lot closer to the mountains now I've kept up the painting - my latest work can be seen under the gallery tab."],
  paintingsBy: "Paintings by Fraser McKechnie.",
  email: "hello@example.com",
  instagram: "https://www.instagram.com/frasermckechnie/",
  ukc: "https://www.ukclimbing.com/user/profile.php?id=317523",
  year: new Date().getFullYear()
};

const TRIPS = [
{
  "id": "two-bivvies",
  "title": "A Tale of Two Bivvies",
  "when": "July 2025",
  "where": "Grand Capucin, Chamonix",
  "image": "images/fraser/swiss-route-grand-capucin.jpg",
  "excerpt": "It was a period of unstable weather in Chamonix.",
  "body": [
    "<blockquote><p>‘Some mountaineers are proud of having done all their climbs without bivouac. How much they have missed!’</p><p>Gaston Rebuffat</p></blockquote>",
    "<p><span class=\"dropcap\">It</span> was a period of unstable weather in Chamonix. The days previous were plagued with afternoon thunderstorms which forced most down from the mountains. However, not all hope was lost, as Meteo bleu predicted a 2 day weather window was opening up.</p>",
    "<p>And open up it did. Lucas and I had spent the evening jumping crevasses on our way down the Vallee Blanche towards the base of Grand Capucin with the goal of climbing the Swiss Route - a 400m 6b-ish trad climb straight up the east face of the granite spire. Such a route would be impossible to complete in a day from Chamonix unless you take performance enhancing drugs, and so we, like most parties, opted to bivouac beneath the route.</p>",
    "<p>Whilst having never actually bivvyed before, I had seen quite a few YouTube videos on the subject and decided to learn on the fly. I began to cut a platform out of the glacier with my boots and soon enough had a decently flat rectangle which fitted my sleeping pad perfectly. Lucas opted to just pick a bit of ground that was flat in the first place, but each to their own. We boiled snow and rehydrated our overpriced freeze dried meals - which tasted shockingly good - before melting even more snow for drinking water. Whilst we milled about completing our tasks, we each stopped momentarily to take in the view of the sun setting behind the distant mountains. I pointed out the Dente du Geant, Lucas found the Walker Spur and we both sat in awe at the scene which had quietly presented itself before us. In that moment I felt like a speck of dust compared to the giants which towered all around.</p>",
    {
      "image": "images/climbing/bivvy.jpg"
    },
    "<p>It was amazing how uneasy the feeling made me. I had gone from an ignorant sense of bliss to realising we were at the mercy of much more than just our climbing abilities. The Tour Ronde, rising 1000 metres out of the glacier to our right, shed rocks every 10 minutes, causing cascading sloughs of snow and rubble to spill down onto the glacier below. The very mountain we were here to climb had a pile of rubble sitting at the bottom of it from a loose gully which melts in the heat of the day and showers rocks down its snow slopes. Whilst I had read about the dangers of this gully in the days prior, seeing it in person put a bit of a lump in my throat. That evening I gained a newfound appreciation of the dangers of the Alps, particularly in summer. I slept for the best part of 45 minutes due to the constant rumbling of the Tour Ronde acting like a premature alarm clock. When we rose from our bivvy bags at 4:30 the next morning Lucas said ‘I was praying that any rockfall hit you and not me’. I chuckled knowing I hoped the exact same, but just didn’t say it!</p>",
    "<p>2 paracetamol, a bite of a cheese baguette and 250mls of water. A breakfast of champions and the only thing I could stomach. We set off on the route at 5:45, climbed around 14 pitches of gorgeous granite reaching the summit at 14:08. After a quick round of selfies we began the 8 abseils back to the glacier, reaching relatively solid ground at 16:15. Despite a few routefinding errors and a couple stuck abseil ropes, the climb went well. However, the last lift to Chamonix was in 90 minutes, so we packed up rapidly and sped off back up the Vallee Blanche. Progress was slow on the uphill. By the time we were at the base of the arête I knew the lifts had stopped and we were spending a night in the station. The arête itself was in horrible nick and felt like walking up a sand dune if the sand dune was made of shit snow and had a thousand metres of free space down its right side.</p>",
    {
      "image": "images/climbing/pitch.jpg"
    },
    "<p>When we reached the top, three words rang into my ears from Lucas:</p>",
    "<p>‘What the fuck’</p>",
    "<p>As it turns out, the lovely people who run the Midi now shut the doors for the evening, locking us out of the warm and dry sanctuary of the lift station and leaving us in the slowly melting ice cave. With no other option we sat up our bivvy bags and began cosying in for a damp and cold night at 3800m. The irony of shivering in a bivvy bag outside a warm dry lift station was not lost on me. We phoned our friends and laughed at our situation - trying to make the most of what was going to be a miserable night. I scrolled on Tiktok for a couple minutes to try to gain some sense of normality, some sense that I wasn’t stuck at the top of a mountain. Looking back this is actually the worst thing ever and says a lot about my relationship with short form media. At the time it helped.</p>",
    {
      "image": "images/climbing/alpine-belay.jpg"
    },
    "<p>At around 21:30 the clouds set in and it started raining. I zipped the bivvy bag most of the way over my head and began breathing a mixture of sweat, mist and carbon dioxide trapped inside the plastic shell. The next few minutes saw my eyes close and my heart rate slow to the rate of sleep. It also saw my ears perk up at the sound of French voices on the other side of the metal door. I jumped up and put my bare feet into my boots. I slammed my body against the door and started banging on it. It opened. I waffled in French and we were let in.</p>",
    "<p>‘Tell no one’ we were told. As such, I would formally like to apologise to the staff at the Mont Blanc Natural Resort for outing you on this occasion. You were very good to us but this is too good a story to not write about. We slept in the heated metal ‘tube’ which stretches over the south face of the Aiguille Du Midi. For the first time in 2 days, I felt safe. My heart rate slowed and I fell asleep. I woke only to the sound of thunder and lightning hitting the lift station. I thought to myself what it might be like if we were still huddling in the ice tunnel, with the winds sweeping us and the rain lashing against our bivvy bags. The rest of the night was spent trying to avoid thoughts of ‘what if’ whilst drifting in and out of consciousness.</p>",
    "<p>In the morning we got the first lift down with the staff who stayed up the night before. We arrived back at the campsite and I stripped into nothing but my trousers then collapsed next to the tent. I lay motionless for 45 minutes before showering and sitting in the campsite café with an espresso and my book for the remainder of the morning.</p>",
    "<p>Climbing the Swiss route is possibly the coolest thing I've ever done but it destroyed me for the rest of the Chamonix trip. I felt shattered for days afterwards and considerably more anxious about glacier travel and rockfall than I was before. On reflection, that is probably a good thing. The Alps in summer was a dangerous place 60 years ago, but in the last 20 years the risks of crevasses and rockfall have increased exponentially. Later on in the trip I turned around whilst climbing what would have been my first 4000m peak as the recent heatwave had practically destroyed the route up the mountain. In order to continue justifying the risk of climbing in the Alps, I feel the need to become acutely aware of the increased dangers that come with rising global temperatures. Chamonix this year was vastly different to how it was last year, and I hate to think of what it will be like in 10 years time. To quote Colin Haley:</p>",
    "<p>‘The 21st century is a depressing era in which to be an alpinist’.</p>"
  ]
}
];

const PAINTINGS = [
  { image: "images/paintings/last-light-on-cerro-torre.jpg", title: "Last Light on Cerro Torre" },
  { image: "images/paintings/lochan-y-gair.jpg", title: "Lochan Y Gair, Spring Thaw" }
];
