export default function handler(req, res) {
  const { id } = req.query;

  // 🔒 MAPPED LINKS (SAFE)
  const links = {
    lec1: "https://player.uacdn.net/lesson-raw/RWLF5YPVPBFHTWADIDKY/output.webm",
    lec2: "https://player.uacdn.net/lesson-raw/0N6IG2ZR7I8WNNXPGJ1T/output.webm",
    lec3: "https://player.uacdn.net/lesson-raw/U15CKTIQPX5K08NM2PXP/output.webm",

    pdf1: "https://player.uacdn.net/slides_pdf/RWLF5YPVPBFHTWADIDKY/Inequality__01_with_anno.pdf",
    pdf2: "https://player.uacdn.net/slides_pdf/0N6IG2ZR7I8WNNXPGJ1T/Inequality__02_with_anno.pdf",
    pdf3: "https://player.uacdn.net/slides_pdf/U15CKTIQPX5K08NM2PXP/Inequality__03_with_anno.pdf"
  };

  if (!id || !links[id]) {
    return res.status(404).send("Invalid link");
  }

  return res.redirect(links[id]);
}
