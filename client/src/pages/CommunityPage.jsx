import { communityImages } from '../data/catalog.js';

export default function CommunityPage({ onExplore }) {
  const { communityAesthetic, communityCourtyard, communityReadingRoom, communitySunlitWall } = communityImages;

  return (
    <section className="community-page" id="collection">
      <div className="community-page-hero">
        <div>
          <p className="eyebrow">THE RETROFIT COMMUNITY</p>
          <h1>
            Good clothes deserve
            <br />
            <em>another story.</em>
          </h1>
          <p>
            RetroFit brings thoughtful sellers and curious shoppers together to keep great fashion in circulation. We
            are building a kinder way to shop—one where style, value, and care for the planet can exist side by side.
          </p>
          <p>
            Every item in our community has lived a little life already. Instead of being forgotten at the back of a
            wardrobe, it can become someone else’s favourite find.
          </p>
          <button className="primary-button" onClick={onExplore}>
            Explore RetroFit <span>→</span>
          </button>
          <p className="community-hero-note">
            <strong>For people who love a good find.</strong> Sell a piece you are ready to pass on, or discover one
            that feels made for your next chapter.
          </p>
        </div>
        <img src={communityAesthetic} alt="A warm, thoughtfully styled community space" />
      </div>
      <div className="community-page-values">
        <article>
          <span>01</span>
          <h2>Share with care</h2>
          <p>List the clothes you no longer wear so someone else can give them a new beginning.</p>
        </article>
        <article>
          <span>02</span>
          <h2>Shop with purpose</h2>
          <p>Find quality pre-loved styles at prices that make thoughtful shopping easy.</p>
        </article>
        <article>
          <span>03</span>
          <h2>Make an impact</h2>
          <p>Every re-worn piece keeps good clothing in circulation and out of waste.</p>
        </article>
      </div>
      <div className="community-page-story">
        <div>
          <p className="eyebrow">MORE THAN A MARKETPLACE</p>
          <h2>A place for clothes, stories, and new beginnings.</h2>
        </div>
        <div>
          <p>
            Fashion moves quickly, but a well-made piece should not have to. A shirt that no longer fits your style, a
            festive outfit worn only once, or a favourite jacket waiting for a new home can still bring confidence and
            joy to another person.
          </p>
          <p>
            That is the heart of RetroFit. We make it simpler to pass on good-quality clothing, discover unique pieces,
            and spend thoughtfully. When you buy pre-loved, you choose personality over sameness and give more value to
            every taka you spend.
          </p>
          <p>
            Our community is for students, first-job professionals, fashion lovers, and anyone who believes great style
            does not need to be brand new. It is a shared space where each listing is treated with honesty, respect, and
            a little excitement.
          </p>
        </div>
      </div>
      <div className="community-photo-story">
        <img
          className="community-photo-large"
          src={communityCourtyard}
          alt="Sunlit courtyard that celebrates the warmth of community"
        />
        <div className="community-photo-copy">
          <p className="eyebrow">ROOTED IN THOUGHTFUL CHOICES</p>
          <h2>Every wardrobe can hold a little more meaning.</h2>
          <p>
            The things we choose to keep, share, and pass along shape the kind of community we build. RetroFit makes room
            for slower choices: clothes that are cared for, stories that are continued, and style that feels personal.
          </p>
          <p>From a once-loved festive outfit to an everyday favourite, each piece can begin again with someone new.</p>
        </div>
      </div>
      <div className="community-gallery" aria-label="Community moments">
        <img src={communityReadingRoom} alt="A warm and thoughtful shared space" />
        <img src={communitySunlitWall} alt="A sunlit corner filled with colour and character" />
      </div>
      <section className="community-commitment" aria-label="Our community commitment">
        <p className="eyebrow">WHY IT MATTERS</p>
        <div>
          <article>
            <strong>01</strong>
            <h3>More thoughtful wardrobes</h3>
            <p>Choose pieces you will love for longer—and help good clothing stay in use.</p>
          </article>
          <article>
            <strong>02</strong>
            <h3>Honest, human exchanges</h3>
            <p>Clear details and respectful communication make every listing feel reliable.</p>
          </article>
          <article>
            <strong>03</strong>
            <h3>Style with less waste</h3>
            <p>Giving a piece another life is a simple, practical step towards better fashion.</p>
          </article>
        </div>
      </section>
      <section className="community-notes">
        <div>
          <p className="eyebrow">A COMMUNITY THAT FEELS PERSONAL</p>
          <h2>There is room for every kind of style.</h2>
        </div>
        <div>
          <p>
            Some people come looking for an affordable everyday essential. Others are hoping to find a colourful festive
            piece, a favourite brand, or something completely unexpected. That is what makes pre-loved fashion feel
            special: every collection is different, and every choice has a story behind it.
          </p>
          <p>
            At RetroFit, we want those stories to feel easy to share. You do not need a perfect wardrobe to take
            part—only a little care for the clothes you have and curiosity for the pieces still waiting to be loved.
          </p>
          <a
            href="#collection"
            onClick={(event) => {
              event.preventDefault();
              onExplore();
            }}
          >
            Explore what is waiting for you
          </a>
        </div>
      </section>
      <div className="community-page-guide">
        <p className="eyebrow">HOW TO BE PART OF IT</p>
        <h2>Small actions. Real impact.</h2>
        <div>
          <article>
            <h3>Sell thoughtfully</h3>
            <p>
              Choose items that are clean, wearable, and ready for their next chapter. Add clear photos and honest
              details about size, condition, and use so buyers can shop with confidence.
            </p>
          </article>
          <article>
            <h3>Buy what you love</h3>
            <p>
              Look for pieces that genuinely fit your wardrobe and your life. A thoughtful purchase is one you will wear
              often, style in your own way, and enjoy for a long time.
            </p>
          </article>
          <article>
            <h3>Keep the story moving</h3>
            <p>
              When you are ready for a change, pass your piece on again. A circular wardrobe is not about owning less
              joy—it is about letting good clothes keep creating it.
            </p>
          </article>
        </div>
      </div>
      <div className="community-closing">
        <p className="eyebrow">YOUR NEXT STORY STARTS HERE</p>
        <h2>Make space. Find something special. Keep it moving.</h2>
        <p>
          Whether you are giving a good piece a new home or discovering one for yourself, you are part of a kinder
          future for fashion.
        </p>
        <button className="primary-button" onClick={onExplore}>
          Explore the collection <span>→</span>
        </button>
      </div>
    </section>
  );
}
