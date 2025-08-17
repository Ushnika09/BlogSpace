import { useState } from "react";

const posts = [
  {
    id: 1,
    title: "Getting Started with Bootstrap",
    text: "Quickly scaffold responsive layouts using Bootstrap 5.",
    full: "With Bootstrap 5, you can scaffold responsive layouts using the grid system and utility classes. Containers, rows, and columns make it easy to align elements across different screen sizes. Combine this with components like buttons, alerts, and forms to prototype pages without writing CSS.",
    img: "https://picsum.photos/600/400?random=1"
  },
  {
    id: 2,
    title: "Utility Classes You’ll Use Daily",
    text: "Spacing, display, and color helpers at your fingertips.",
    full: "Bootstrap utilities cover spacing, display, alignment, and color helpers. Instead of writing custom CSS, you can add `mt-3` for margin-top, `text-center` for alignment, or `bg-primary` for background color. This saves time and ensures consistent styling.",
    img: "https://picsum.photos/600/400?random=2"
  },
  {
    id: 3,
    title: "Build a Navbar Like a Pro",
    text: "Responsive navbars with togglers and collapses.",
    full: "Navbars collapse automatically on smaller devices. By combining `navbar-expand-lg` with `navbar-toggler` and `collapse navbar-collapse`, you create professional responsive menus. You can also add forms, dropdowns, and branding inside.",
    img: "https://picsum.photos/600/400?random=3"
  },
  {
    id: 4,
    title: "Cards for Content",
    text: "Images, titles, and buttons in a clean grid.",
    full: "Bootstrap cards allow you to combine images, titles, text, and buttons in a consistent layout. They adapt to the grid, so you can display blog posts, products, or portfolios neatly on any device.",
    img: "https://picsum.photos/600/400?random=4"
  },
  {
    id: 5,
    title: "Typography Tricks",
    text: "Headings, display text, and muted notes.",
    full: "Bootstrap typography includes classes for headings (`h1`–`h6`), display text (`display-1`–`display-6`), and muted text (`text-muted`). These classes let you maintain a clean hierarchy and accessible text styles.",
    img: "https://picsum.photos/600/400?random=5"
  },
  {
    id: 6,
    title: "Grid System Secrets",
    text: "12-column system explained simply.",
    full: "Bootstrap’s 12-column grid is the heart of responsive design. You can span multiple columns with classes like `col-6` or `col-md-4`. Combine breakpoints (`sm`, `md`, `lg`, `xl`) for full control over layouts at every screen size.",
    img: "https://picsum.photos/600/400?random=6"
  },
  {
    id: 7,
    title: "Buttons with Style",
    text: "Primary, secondary, and more variations.",
    full: "Bootstrap buttons come in styles like `btn-primary`, `btn-secondary`, and `btn-outline-dark`. Sizes can be adjusted with `btn-sm` or `btn-lg`. Group buttons together with `btn-group` for toolbars and actions.",
    img: "https://picsum.photos/600/400?random=7"
  },
  {
    id: 8,
    title: "Forms Made Easy",
    text: "Styled inputs, labels, and validation.",
    full: "Forms in Bootstrap include styled inputs, labels, selects, checkboxes, and validation feedback. Use `.form-control` for inputs and `.form-check` for checkboxes. You can align forms inline or stack them vertically.",
    img: "https://picsum.photos/600/400?random=8"
  },
  {
    id: 9,
    title: "Modals and Popups",
    text: "Interactive overlays for alerts and content.",
    full: "Bootstrap modals let you display alerts, forms, or custom content in a popup overlay. Trigger them with buttons using `data-bs-toggle='modal'` and add animation with `.fade`. They’re perfect for confirmations and dialogs.",
    img: "https://picsum.photos/600/400?random=9"
  },
  {
    id: 10,
    title: "Bootstrap Icons",
    text: "Vector icons for buttons and navs.",
    full: "Bootstrap Icons provide scalable vector graphics for use in navbars, buttons, and footers. You can include them with `<i class='bi bi-twitter'></i>` and style with utility classes like `fs-4` or `text-primary`.",
    img: "https://picsum.photos/600/400?random=10"
  },
  {
    id: 11,
    title: "Responsive Images",
    text: "Make images scale correctly on all screens.",
    full: "Add `img-fluid` to make images responsive. This ensures they scale within their parent container without breaking layouts. Combine with `rounded` or `shadow` for polished visuals.",
    img: "https://picsum.photos/600/400?random=11"
  },
  {
    id: 12,
    title: "Footers That Stick",
    text: "Simple sticky footers with flexbox.",
    full: "By using `d-flex flex-column min-vh-100` on your main wrapper and `mt-auto` on the footer, you can create sticky footers that always stay at the bottom, even when content is short.",
    img: "https://picsum.photos/600/400?random=12"
  }
];

export default function Posts() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="posts" className="container pb-5">
      <h2 className="h3 fw-bold mb-4">Latest Posts</h2>
      <div className="row g-4">
        {posts.map((p) => (
          <div className="col-12 col-md-6 col-lg-4" key={p.id}>
            <div className="card h-100 shadow-sm">
              <img src={p.img} className="card-img-top" alt={p.title} />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{p.title}</h5>
                <p className="card-text">{selected === p.id ? p.full : p.text}</p>
                <button
                  className="btn btn-primary mt-auto"
                  onClick={() => setSelected(selected === p.id ? null : p.id)}
                >
                  {selected === p.id ? "Show less" : "Read more"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
