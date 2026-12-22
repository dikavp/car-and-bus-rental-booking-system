import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Ini website pertama ku cuy</h1>
      <p>mobil dan bus</p>
      <Link href={"/layanan"}>layanan</Link>
    </main>
  );
}
