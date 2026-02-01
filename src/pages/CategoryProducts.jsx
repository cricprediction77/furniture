import { useParams, Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import "./CategoryProducts.css";
import React, { useState, useRef, useEffect } from "react";

export default function CategoryProducts() {
  const { category } = useParams();
  const [showCamera, setShowCamera] = useState(false);
  const [arProduct, setArProduct] = useState(null);
  const videoRef = useRef(null);

  const startCamera = (product) => {
    setArProduct(product);
    setShowCamera(true);
  };

  const stopCamera = () => setShowCamera(false);

  useEffect(() => {
    if (!showCamera) return;

    let stream;

    const enableCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera error:", err);
      }
    };

    enableCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [showCamera]);

  const data = {
    sofas: [
      {
        id: "sofa-1",
        name: "Cloud Comfort Sofa",
        price: 89999,
        img: "https://dko97fmntp7zh.cloudfront.net/dd3cfae3-68e7-49ed-841c-afa7f45f117e_Houston-Royal-Luxury-Style-Hand-Carved-Sofa-Set.jpg",
        desc: "Premium modular sofa with ultra soft comfort.",
        rating: 5,
      },
      {
        id: "sofa-2",
        name: "Emerald Velvet",
        price: 74999,
        img: "https://images.unsplash.com/photo-1573866926487-a1865558a9cf?q=80&w=800",
        desc: "Luxury velvet finish with strong wooden base.",
        rating: 4,
      },

      // 🆕 Newly Added Sofas
      {
        id: "sofa-3",
        name: "Urban Chic Sofa",
        price: 52999,
        img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=500",
        desc: "Compact modern sofa perfect for stylish apartments.",
        rating: 3,
      },
      {
        id: "sofa-4",
        name: "Minimalist Grey Sofa",
        price: 48999,
        img: "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?q=80&w=500",
        desc: "Soft fabric sofa with a clean minimalist design.",
        rating: 5,
      },
      {
        id: "sofa-5",
        name: "Scandinavian Comfort Sofa",
        price: 61999,
        img: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=500",
        desc: "Nordic style sofa with wooden legs and cozy cushions.",
        rating: 4,
      },
      {
        id: "sofa-6",
        name: "Luxury Leather Sofa",
        price: 95999,
        img: "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=500",
        desc: "Premium leather sofa built for elegance and durability.",
        rating: 5,
      },
      {
        id: "sofa-7",
        name: "Classic Brown Sofa",
        price: 57999,
        img: "https://images.unsplash.com/photo-1567016432779-094069958ea5?q=80&w=500",
        desc: "Traditional style sofa with plush seating comfort.",
        rating: 5,
      },
      {
        id: "sofa-8",
        name: "Contemporary Blue Sofa",
        price: 54999,
        img: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=500",
        desc: "Bright modern sofa that adds a pop of color to your home.",
        rating: 3,
      },
      {
        id: "sofa-9",
        name: "Cine-Luxe Power Recliner",
        price: 99999,
        img: "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?q=80&w=800",
        desc: "Top-grain leather with motorized reclining and adjustable headrests.",
        rating: 4,
      },
      {
        id: "sofa-10",
        name: "Eversoft Linen Elegant",
        price: 46999,
        img: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=800",
        desc: "Breathable linen fabric with a reinforced solid oak frame.",
        rating: 5,
      },
      {
        id: "sofa-11",
        name: "Vantage L-Shape Sectional",
        price: 87999,
        img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800",
        desc: "A modular masterpiece with deep seating and a reversible chaise lounge.",
        rating: 5,
      },
      {
        id: "sofa-12",
        name: "Luna Curved Bouclé Sofa",
        price: 115000,
        img: "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=800",
        desc: "Sculptural moon-shaped silhouette in trending cream bouclé fabric.",
        rating: 3,
      },
    ],
    chairs: [
      {
        id: "chair-1",
        name: "Velvet Wingback",
        price: 24999,
        img: "https://images.unsplash.com/photo-1586158291800-2665f07bba79?q=80&w=800",
        desc: "Classic royal wingback chair with plush emerald velvet.",
        rating: 5,
      },
      {
        id: "chair-2",
        name: "Mid-Century Lounge",
        price: 32000,
        img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=800",
        desc: "Iconic walnut wood frame with a comfortable leather seat.",
        rating: 5,
      },
      {
        id: "chair-3",
        name: "Bouclé Accent Chair",
        price: 18500,
        img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800",
        desc: "Trending textured bouclé fabric in a modern sculptural shape.",
        rating: 4,
      },
      {
        id: "chair-4",
        name: "Minimalist Nordic",
        price: 12999,
        img: "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=800",
        desc: "Sleek, lightweight oak chair perfect for study or dining.",
        rating: 4,
      },
      {
        id: "chair-5",
        name: "Executive Leather",
        price: 45000,
        img: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=800",
        desc: "High-back Italian leather with ergonomic lumbar support.",
        rating: 5,
      },
      {
        id: "chair-6",
        name: "Rattan Boho Armchair",
        price: 15999,
        img: "https://images.unsplash.com/photo-1586158291093-68f773646ca4?q=80&w=800",
        desc: "Hand-woven natural rattan for a cozy, earthy living space.",
        rating: 5,
      },
      {
        id: "chair-7",
        name: "Sleek Swivel Shell",
        price: 21000,
        img: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?q=80&w=800",
        desc: "Modern 360-degree swivel chair with a matte metal base.",
        rating: 4,
      },
      {
        id: "chair-8",
        name: "Vintage Velvet Club",
        price: 28000,
        img: "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=800",
        desc: "Deep-seated club chair with antique brass leg finish.",
        rating: 5,
      },
      {
        id: "chair-9",
        name: "Tufted Vanity Chair",
        price: 14500,
        img: "https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=800",
        desc: "Elegant button-tufted backrest with soft pastel upholstery.",
        rating: 3,
      },
      {
        id: "chair-10",
        name: "The Hanging Egg",
        price: 38000,
        img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800",
        desc: "Luxury indoor hanging swing chair for ultimate relaxation.",
        rating: 3,
      },
      {
        id: "chair-11",
        name: "Curved Moon Accent",
        price: 22500,
        img: "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=800",
        desc: "Sculptural silhouette in trending cream bouclé.",
        rating: 5,
      },
      {
        id: "chair-12",
        name: "Gold Leaf Dining",
        price: 11000,
        img: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?q=80&w=800",
        desc: "Stainless steel with a gold finish and velvet seating.",
        rating: 5,
      },
    ],
    beds: [
      {
        id: "bed-1",
        name: "Emerald Velvet Tufted",
        price: 55000,
        img: "https://m.media-amazon.com/images/I/71dR5cIwh+L._AC_UF1000,1000_QL80_.jpg",
        desc: "Luxurious deep-green velvet with a classic button-tufted headboard.",
        rating: 5,
      },
      {
        id: "bed-2",
        name: "Scandinavian Oak Platform",
        price: 42000,
        img: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=1200",
        desc: "Minimalist light oak frame with clean lines and integrated slats.",
        rating: 4,
      },
      {
        id: "bed-3",
        name: "Modern Bouclé Bed",
        price: 48500,
        img: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?q=80&w=1200",
        desc: "Trending textured bouclé fabric for a soft, sculptural bedroom feel.",
        rating: 4,
      },
      {
        id: "bed-4",
        name: "Industrial Iron Frame",
        price: 28999,
        img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1200",
        desc: "Matte black powder-coated iron for a rugged, urban loft vibe.",
        rating: 5,
      },
      {
        id: "bed-5",
        name: "Royal Wingback Bed",
        price: 62000,
        img: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?q=80&w=1200",
        desc: "Stately tall wingback headboard upholstered in premium linen.",
        rating: 3,
      },
      {
        id: "bed-6",
        name: "Floating Walnut Bed",
        price: 58000,
        img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1200",
        desc: "Solid walnut construction with a recessed base for a floating effect.",
        rating: 3,
      },
      {
        id: "bed-7",
        name: "Canopy Dream Bed",
        price: 65000,
        img: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1200",
        desc: "Elegant four-poster canopy frame in a minimalist metal finish.",
        rating: 5,
      },
      {
        id: "bed-8",
        name: "Boho Rattan Headboard",
        price: 34500,
        img: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=1200",
        desc: "Natural hand-woven rattan backrest for a cozy, organic atmosphere.",
        rating: 5,
      },
      {
        id: "bed-9",
        name: "Velvet Storage Bed",
        price: 52000,
        img: "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1200",
        desc: "Practical luxury with hydraulic lift storage and soft grey velvet.",
        rating: 4,
      },
      {
        id: "bed-10",
        name: "Cloud Low-Profile",
        price: 47000,
        img: "https://wehomzfurn.com/cdn/shop/products/4d52ba250441dadc570241ed0d92fb6c18e2ff9b.jpg?v=1667758025",
        desc: "Ultra-low platform bed with overstuffed cushions for maximum comfort.",
        rating: 4,
      },
      {
        id: "bed-11",
        name: "Mid-Century Tapered",
        price: 39000,
        img: "https://www.povison.com/blog/wp-content/uploads/2025/09/13-mid-century-modern-bedroom-design-ideas.webp",
        desc: "Iconic flared legs and a warm chestnut wood finish.",
        rating: 3,
      },
      {
        id: "bed-12",
        name: "Marble Inlay Luxury",
        price: 75000,
        img: "https://d3gq2merok8n5r.cloudfront.net/abhinav/ond-1634120396-Obfdc/jfm-2024-1704560007-SGQ6F/guest-bedroom-1704561207-hCBMj/gb-6-1710413106-fp0cw.jpg",
        desc: "Hand-crafted frame featuring subtle marble accents and gold trim.",
        rating: 3,
      },
    ],
    dining: [
      {
        id: "dining-1",
        name: "Carrara Marble Elite",
        price: 85000,
        img: "https://www.brabbu.com/en/inspiration-and-ideas/wp-content/uploads/2015/10/Carrara-Marble-Dining-table-for-Classical-Dining-Rooms-1.jpg",
        desc: "Solid white marble top with a sculptural brushed gold pedestal base.",
        rating: 5,
      },
      {
        id: "dining-2",
        name: "Scandi Light Oak",
        price: 42000,
        img: "https://pictureperfecthome.co.uk/wp-content/uploads/2025/11/Rustic-Scandi-Japandi-Light-Oak-Wood-4-Seater-Round-Dining-Table-110cm.jpg",
        desc: "Minimalist Nordic design crafted from sustainable solid oak wood.",
        rating: 3,
      },
      {
        id: "dining-3",
        name: "Industrial Live Edge",
        price: 58000,
        img: "https://www.woodensure.com/assets/images/galleries/HzhPKB.jpg",
        desc: "Authentic walnut wood slab with rugged matte black steel legs.",
        rating: 3,
      },
      {
        id: "dining-4",
        name: "Modern Glass Prism",
        price: 35999,
        img: "https://www.fernhotels.com/_next/image?url=https%3A%2F%2Fwww.fernhotels.com%2Fapi%2Fuploads%2Fimages%2F1743152146_4_TFR_Udaipur_Prism_01.jpg&w=828&q=75",
        desc: "Tempered glass surface with a geometric interlocking wood base.",
        rating: 4,
      },
      {
        id: "dining-5",
        name: "Mid-Century Oval",
        price: 49500,
        img: "https://moderncre8ve.com/cdn/shop/files/IMG_2320_grande.jpg?v=1728934300",
        desc: "Iconic retro silhouette featuring tapered legs and a warm walnut finish.",
        rating: 5,
      },
      {
        id: "dining-6",
        name: "Black Noir Monolith",
        price: 72000,
        img: "https://cdn.mohd.it/cache/image/width=800,format=webp/media/catalog/product/p/o/poliform-monolith-low-sahara3.jpg",
        desc: "Sleek all-black matte dining table for a bold, ultra-modern statement.",
        rating: 5,
      },
      {
        id: "dining-7",
        name: "Coastal Rattan Set",
        price: 38000,
        img: "https://www.rattanimports.com/cdn/shop/products/designer-wicker-rattan-by-tribor-dining-set-naples-5-piece-wicker-dining-set-4x-n22-by-designer-wicker-from-tribor-1166559263.jpg?v=1747223428",
        desc: "Earthy hand-woven rattan textures perfect for a bright breakfast nook.",
        rating: 4,
      },
      {
        id: "dining-8",
        name: "Art Deco Brass",
        price: 92000,
        img: "https://media.istockphoto.com/id/1263859308/photo/luxurious-trendy-dining-room-interior-in-art-deco-style-beige-interior-with-green-furniture.jpg?s=612x612&w=0&k=20&c=33nCnNSbQArByEhJZhsEV9Dfj5yah-kNh_u0e93E5m0=",
        desc: "High-gloss lacquered top with luxury antique brass inlay detailing.",
        rating: 3,
      },
      {
        id: "dining-9",
        name: "Compact Urban Bistro",
        price: 21500,
        img: "https://thumbs.dreamstime.com/b/cafe-terrace-small-european-city-summer-day-43650562.jpg",
        desc: "Space-saving circular table ideal for modern apartment living.",
        rating: 4,
      },
      {
        id: "dining-10",
        name: "Farmhouse Trestle",
        price: 54000,
        img: "https://m.media-amazon.com/images/I/91wS40IFzpL._AC_UF894,1000_QL80_.jpg",
        desc: "Rustic reclaimed wood with a sturdy double-trestle base design.",
        rating: 3,
      },
      {
        id: "dining-11",
        name: "Smoked Chrome Glass",
        price: 46000,
        img: "https://m.media-amazon.com/images/I/912zK37dBmL.jpg",
        desc: "Sultry smoked glass top paired with high-shine chrome architecture.",
        rating: 4,
      },
      {
        id: "dining-12",
        name: "Minimalist Slate",
        price: 61000,
        img: "https://image.made-in-china.com/202f0j00fMKhplCyhPrU/Italian-Modern-Minimalist-Slate-Table-Simple-Family-Dining-Table.webp",
        desc: "Heat-resistant slate-grey ceramic top for a durable, clean aesthetic.",
        rating: 5,
      },
    ],
    lighting: [
      {
        id: "light-1",
        name: "Crystal Cascade Chandelier",
        price: 125000,
        img: "https://images.unsplash.com/photo-1543157145-f78c636d023d?q=80&w=800",
        desc: "Multi-tier K9 crystal drops with a hand-polished gold-finished frame.",
        rating: 5,
      },
      {
        id: "light-2",
        name: "Modern Orb Pendant",
        price: 28000,
        img: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=800",
        desc: "Sleek frosted glass spheres suspended by minimalist brass rods.",
        rating: 4,
      },
      {
        id: "light-3",
        name: "Vintage Art Deco Sconce",
        price: 15500,
        img: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=800",
        desc: "Antique brass wall lamp featuring fluted glass and warm ambient glow.",
        rating: 5,
      },
      {
        id: "light-4",
        name: "Geometric Prism Lantern",
        price: 32000,
        img: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=800",
        desc: "Interlocking metal frames with an open-air design for modern foyers.",
        rating: 4,
      },
      {
        id: "light-5",
        name: "Royal Empire Grand",
        price: 210000,
        img: "https://image.made-in-china.com/365f3j00SBncIHhKGFkb/Retro-Vintage-Royal-Empire-Ball-Style-Big-LED-Crystal-Modern-Chandelier-Lamp.webp",
        desc: "A massive statement piece with thousands of hand-strung crystal beads.",
        rating: 5,
      },
      {
        id: "light-6",
        name: "Minimalist Arc Floor Lamp",
        price: 18900,
        img: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=800",
        desc: "Elegant overhanging silhouette with a heavy marble base for stability.",
        rating: 4,
      },
      {
        id: "light-7",
        name: "Industrial Edison Bar",
        price: 24500,
        img: "https://images.unsplash.com/photo-1520699049698-acd2fccb8cc8?q=80&w=800",
        desc: "Matte black iron bar featuring exposed filament bulbs for a loft feel.",
        rating: 3,
      },
      {
        id: "light-8",
        name: "Celestial Gold Halo",
        price: 68000,
        img: "https://images.unsplash.com/photo-1542728928-1413d1894ed1?q=80&w=800",
        desc: "LED ring pendant with a brushed champagne gold finish and dimmable light.",
        rating: 5,
      },
      {
        id: "light-9",
        name: "Lotus Petal Table Lamp",
        price: 12000,
        img: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?q=80&w=800",
        desc: "Ceramic base with hand-molded textures and a premium silk shade.",
        rating: 4,
      },
      {
        id: "light-10",
        name: "Mid-Century Sputnik",
        price: 45000,
        img: "https://img.shopstyle-cdn.com/sim/f5/69/f569f26e4e18f0ccd559fae9e8e43078_best/kleankin-26-modern-gold-5-light-sputnik-chandelier-with-clear-glass-shades-mid-century-style-pendant-light-bulbs-not-included.jpg",
        desc: "Dynamic starburst design with adjustable arms and chrome finish.",
        rating: 4,
      },
      {
        id: "light-11",
        name: "Smoked Pearl Drop",
        price: 37000,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp_PpQwiqwQFhJN9BTuIYScQdpTpM_Z49s3g&s",
        desc: "Tear-drop shaped smoked glass that creates a moody, sultry atmosphere.",
        rating: 5,
      },
      {
        id: "light-12",
        name: "Abstract Linear Beam",
        price: 59000,
        img: "https://images.unsplash.com/photo-1563298723-dcfebaa392e3?q=80&w=800",
        desc: "Ultra-thin architectural LED beam perfect for minimalist dining rooms.",
        rating: 5,
      },
    ],
  };

  const items = data[category] || [];
  const { likedItems, toggleLike } = useWishlist();

  return (
    <div className="category-page">
      <h1 className="category-title">{category?.toUpperCase()} COLLECTION</h1>

      {items.length === 0 ? (
        <p style={{ textAlign: "center" }}>No items found.</p>
      ) : (
        <div className="product-grid">
          {items.map((item) => (
            <div key={item.id} className="product-card">
              <div
                className={`wishlist-icon ${
                  likedItems.some((p) => String(p.id) === String(item.id))
                    ? "active"
                    : ""
                }`}
                onClick={() => toggleLike(item)}
              >
                {likedItems.some((p) => String(p.id) === String(item.id))
                  ? "♥"
                  : "♡"}
              </div>

              <img src={item.img} alt={item.name} />
              <h3>{item.name}</h3>
              <p className="desc">{item.desc}</p>
              <p className="price">₹{item.price.toLocaleString()}</p>

              <div className="card-actions">
                <Link
                  to={`/product/${item.id}`}
                  state={{ product: item }}
                  className="btn-primary"
                >
                  Book
                </Link>
                <button
                  className="btn-secondary"
                  onClick={() => startCamera(item)}
                >
                  View in AR
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {showCamera && arProduct && (
        <div className="camera-modal">
          <div className="camera-box">
            <div className="camera-frame">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="camera-video"
              />
              <img
                src={arProduct.img}
                alt="AR Preview"
                className="ar-overlay-img"
              />
            </div>

            <button className="close-camera" onClick={stopCamera}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
