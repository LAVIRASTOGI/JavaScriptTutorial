export default function formatName(name) {
  return name.trim().replace(/^\w/, (letter) => letter.toUpperCase());
}
