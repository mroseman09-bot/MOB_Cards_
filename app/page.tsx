"use client";

import { useState } from "react";

const cards = [
  { name: "Victor Wembanyama RC Prizm PSA 10", price: 120, img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=700", sold: false },
  { name: "Shohei Ohtani Chrome PSA 9", price: 60, img: "https://images.unsplash.com/photo-1508344928928-7165b67de128?w=700", sold: false },
  { name: "LeBron James Prizm PSA 9", price: 85, img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=700", sold: true },
  { name: "Luka Doncic Select PSA 9", price: 75, img: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=700", sold: false },
  { name: "Anthony Edwards RC PSA 10", price: 45, img: "https://images.unsplash.com/photo-1608245449230-4ac19066d2d0?w=700", sold: false },
  { name: "Julio Rodriguez RC PSA 9", price: 35, img: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=700", sold: false },
];

const reviews = [
  "Legit and easy to work with!",
  "Got tracking within 15 minutes of payment.",
  "Great seller. Fast and secure shipping.",
  "Love the guy and super fast shipping.",
];

export default function Page() {
  const [page, setPage] = useState("home");
  const [selected, setSelected] = useState<any>(null);
  const [notis, setNotis] = useState(false);

  return (
    <main className="site">
      <nav className="nav">
        <div className="brand" onClick={() => { setPage("home"); setSelected(null); }}>
          <span>MOB</span> CARDS
        </div>

        <div className="navlinks">
          <button onClick={() => { setPage("home"); setSelected(null); }}>Home</button>
          <button onClick={() => { setPage("cards"); setSelected(null); }}>Cards</button>
          <button onClick={() => { setPage("reviews"); setSelected(null); }}>Reviews</button>
          <button onClick={() => { setPage("admin"); setSelected(null); }}>Admin</button>
          <button onClick={() => setNotis(!notis)}>🔔 4</button>
        </div>

        {notis && (
          <div className="dropdown">
            <b>Notifications</b>
            <p>New offer on Wemby RC</p>
            <p>Card sold: LeBron Prizm</p>
            <p>New review received</p>
            <p>Tracking uploaded</p>
          </div>
        )}
      </nav>

      {page === "home" && (
        <>
          <section className="hero">
            <div className="holo">MOB<br />CARDS</div>

            <div className="heroText">
              <p className="tag">BUY • SELL • COLLECT</p>
              <h1><span>MOB</span> CARDS</h1>
              <p className="sub">
                Premium sports cards, fast shipping, secure payments,
                and real buyer proof from Instagram and Whatnot.
              </p>

              <div className="buttons">
                <button className="primary" onClick={() => setPage("cards")}>Shop Cards →</button>
                <button onClick={() => setPage("reviews")}>View Reviews</button>
              </div>

              <div className="badges">
                <div>⭐ <b>5.0 Rating</b><small>20+ Reviews</small></div>
                <div>🚚 <b>Fast Shipping</b><small>Ships in 1 business day</small></div>
                <div>🔒 <b>Secure Checkout</b><small>Encrypted & safe</small></div>
                <div>✅ <b>Trusted Seller</b><small>Verified & reliable</small></div>
              </div>

              <p className="social">Instagram: <b>@mob_cards_</b> | Whatnot: <b>mob_cards</b></p>
            </div>

            <div className="week">
              <p>CARD OF THE WEEK</p>
              <img src={cards[0].img} />
              <h3>{cards[0].name}</h3>
              <h2>${cards[0].price}.00</h2>
              <button onClick={() => setSelected(cards[0])}>View Card →</button>
            </div>
          </section>

          <section className="recent">
            <div className="sectionHead">
              <h2>Recent Sales</h2>
              <span>View All Sales →</span>
            </div>
            <div className="salesGrid">
              {cards.slice(0, 4).map((c, i) => (
                <div className="sale" key={i}>
                  <img src={c.img} />
                  <div>
                    <b>{c.name}</b>
                    <p>${c.price}.00</p>
                    <small>May {30 - i}, 2024</small>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="sectionHead">
              <h2>New Arrivals</h2>
              <span>View All</span>
            </div>
            <div className="cardGrid">
              {cards.map((c, i) => (
                <div className="card" key={i} onClick={() => setSelected(c)}>
                  <button className="heart">♡</button>
                  {c.sold && <span className="sold">SOLD</span>}
                  <img src={c.img} />
                  <h3>{c.name}</h3>
                  <p>${c.price}.00</p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {page === "cards" && !selected && (
        <section>
          <h1>All Cards</h1>
          <div className="filters">
            <input placeholder="Search cards, players, teams..." />
            <select><option>Price Low to High</option><option>Price High to Low</option></select>
            <select><option>All Sports</option><option>Basketball</option><option>Baseball</option></select>
            <button>RC Filter</button>
          </div>

          <div className="cardGrid">
            {cards.map((c, i) => (
              <div className="card" key={i} onClick={() => setSelected(c)}>
                <button className="heart">♡</button>
                {c.sold && <span className="sold">SOLD</span>}
                <img src={c.img} />
                <h3>{c.name}</h3>
                <p>${c.price}.00</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {selected && (
        <section className="product">
          <button onClick={() => setSelected(null)}>← Back</button>
          <div className="productBox">
            <img className="bigImg" src={selected.img} />
            <div className="productInfo">
              <h1>{selected.name}</h1>
              <h2>${selected.price}.00</h2>
              <p>Premium card. Ships fast, safely packaged, and ready for your collection.</p>
              <button className="primary" disabled={selected.sold}>
                {selected.sold ? "Sold" : "Buy Now"}
              </button>
              <div className="offer">
                <h3>Make an Offer</h3>
                <input placeholder="Enter offer amount" />
                <button>Send Offer</button>
              </div>
              <p><b>Shipping:</b> Ships in 1 business day</p>
              <p><b>Payments:</b> Apple Pay / Credit Card later</p>
            </div>
          </div>
        </section>
      )}


      {page === "reviews" && (
        <section>
          <h1>Reviews</h1>
          <div className="reviewTop">
            <h2>5.0 ⭐</h2>
            <p>Instagram: @mob_cards_ | Whatnot: mob_cards</p>
          </div>
          <div className="reviews">
            {reviews.map((r, i) => (
              <div className="review" key={i}>
                <h3>⭐⭐⭐⭐⭐ Verified Buyer</h3>
                <p>{r}</p>
              </div>
            ))}
          </div>
          <div className="proof">
            <h2>Instagram + Whatnot Proof Gallery</h2>
            <p>Add your review screenshots here later.</p>
          </div>
        </section>
      )}
      {page === "admin" && (
        <section>
          <h1>Admin Dashboard</h1>
          <div className="stats">
            <div><h2>$10,000+</h2><p>Total Sales</p></div>
            <div><h2>100+</h2><p>Orders</p></div>
            <div><h2>20+</h2><p>Reviews</p></div>
            <div><h2>4</h2><p>Notifications</p></div>
          </div>
          <div className="upload">
            <h2>Upload Card</h2>
            <input placeholder="Card name" />
            <input placeholder="Price" />
            <input placeholder="Image URL" />
            <textarea placeholder="Description" />
            <button className="primary">Add Card</button>
          </div>
        </section>
      )}

      <style jsx>{`
      
      .site {
        min-height: 100vh;
        background:
          radial-gradient(circle at 52% 6%, rgba(155, 92, 255, 0.32), transparent 28%),
          radial-gradient(circle at 76% 26%, rgba(34, 211, 238, 0.12), transparent 24%),
          radial-gradient(circle at 18% 100%, rgba(124, 58, 237, 0.16), transparent 28%),
          #030408;
        color: white;
        font-family: Arial, sans-serif;
        padding: 0 42px 70px;
        overflow-x: hidden;
      }
        .nav {
          height: 82px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(255,255,255,.12);
          position: relative;
        }

        .brand {
          font-size: 30px;
          font-weight: 900;
          letter-spacing: -1px;
          cursor: pointer;
        }

        .brand span, h1 span, .tag, .sectionHead span, .week p, .social b, h2 {
          color: #9b5cff;
        }

        .navlinks {
          display: flex;
          gap: 14px;
          align-items: center;
        }

        button {
          background: rgba(255,255,255,.06);
          color: white;
          border: 1px solid rgba(255,255,255,.16);
          padding: 12px 18px;
          border-radius: 12px;
          cursor: pointer;
          font-weight: 700;
          backdrop-filter: blur(10px);
        }

        button:hover {
          border-color: #9b5cff;
          box-shadow: 0 0 18px rgba(155,92,255,.35);
        }

        .primary {
          background: linear-gradient(135deg, #7c3aed, #a855f7);
          border: none;
        }

        .dropdown {
          position: absolute;
          right: 0;
          top: 70px;
          background: rgba(10,10,16,.94);
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 16px;
          padding: 18px;
          width: 280px;
          z-index: 10;
        }

        .hero {
          position: relative;
          min-height: 560px;
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: 40px;
          align-items: center;
          overflow: hidden;
        }

        .holo {
          position: absolute;
          left: 31%;
          top: 9%;
          font-size: clamp(100px, 14vw, 210px);
          font-weight: 1000;
          line-height: 0.78;
          letter-spacing: -12px;
          opacity: 0.23;
          transform: rotate(-8deg) skew(-4deg);
          background: linear-gradient(115deg, #7038ff, #ffffff, #22d3ee, #a855f7, #ffffff);
          -webkit-background-clip: text;
          color: transparent;
          filter: drop-shadow(0 0 32px rgba(166, 108, 255, 0.35));
          pointer-events: none;
        }

        .heroText {
          position: relative;
          z-index: 2;
        }

        .tag {
          font-weight: 900;
          letter-spacing: 4px;
        }

        h1 {
          font-size: 72px;
          margin: 16px 0;
          letter-spacing: -3px;
        }

        .sub {
          color: #d1d5db;
          max-width: 620px;
          font-size: 19px;
          line-height: 1.6;
        }

        .buttons {
          display: flex;
          gap: 16px;
          margin: 28px 0;
        }

        .badges {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin: 28px 0;
        }

        .badges div, .week, .recent, .card, .review, .reviewTop, .proof, .productInfo, .upload, .stats div {
          background: rgba(255,255,255,.045);
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 18px;
          backdrop-filter: blur(14px);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.05);
        }

        .badges div {
          padding: 18px;
          display: grid;
          gap: 6px;
        }

        small, .social {
          color: #aeb3bf;
        }

        .week {
          position: relative;
          z-index: 2;
          padding: 28px;
          border-color: rgba(155,92,255,.35);
        }

        .week img {
          width: 100%;
          height: 280px;
          object-fit: cover;
          border-radius: 14px;
          margin: 12px 0;
        }

        .recent {
          padding: 24px;
          margin-bottom: 28px;
        }

        .sectionHead {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 26px 0 16px;
        }

        .salesGrid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }

        .sale {
          display: flex;
          gap: 14px;
          padding: 12px;
          border: 1px solid rgba(255,255,255,.08);
          border-radius: 14px;
          background: rgba(0,0,0,.25);
        }

        .sale img {
          width: 70px;
          height: 90px;
          object-fit: cover;
          border-radius: 8px;
        }

        .sale p, .card p {
          color: #9b5cff;
          font-weight: 800;
        }

        .cardGrid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 18px;
        }

        .card {
          padding: 16px;
          position: relative;
          cursor: pointer;
          transition: .2s;
        }

        .card:hover {
          transform: translateY(-4px);
          border-color: rgba(155,92,255,.5);
        }

        .card img {
          width: 100%;
          height: 180px;
          object-fit: cover;
          border-radius: 12px;
        }

        .heart {
          position: absolute;
          top: 14px;
          right: 14px;
          padding: 6px 10px;
          border-radius: 999px;
        }

        .sold {
          position: absolute;
          top: 14px;
          left: 14px;
          background: #ef4444;
          padding: 6px 10px;
          border-radius: 999px;
          font-weight: 900;
        }

        .filters {
          display: flex;
          gap: 12px;
          margin: 20px 0;
        }

        input, select, textarea {
          background: rgba(255,255,255,.06);
          color: white;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 12px;
          padding: 13px;
        }

        .filters input {
          width: 360px;
        }

        .productBox {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin-top: 20px;
        }

        .bigImg {
          width: 100%;
          height: 600px;
          object-fit: cover;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,.15);
        }

        .productInfo, .upload {
          padding: 24px;
          display: grid;
          gap: 14px;
        }

        .offer {
          display: grid;
          gap: 10px;
          margin: 12px 0;
        }

        .reviews {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
          margin-top: 20px;
        }

        .review, .reviewTop, .proof {
          padding: 20px;
        }

        .bigBadges {
          margin-top: 30px;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin: 24px 0;
        }

        .stats div {
          padding: 20px;
        }

        @media (max-width: 900px) {
          .site { padding: 0 18px 40px; }
          .nav, .navlinks { flex-wrap: wrap; height: auto; padding: 18px 0; }
          .hero, .productBox { grid-template-columns: 1fr; }
          .badges, .salesGrid, .cardGrid, .reviews, .stats { grid-template-columns: 1fr; }
          h1 { font-size: 46px; }
          .holo { font-size: 90px; left: 10%; top: 20%; }
          .filters { flex-direction: column; }
          .filters input { width: auto; }
        }
      `}</style>
    </main>
  );
}