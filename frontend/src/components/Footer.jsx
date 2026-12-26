export default function Footer() {
  const link = 'underline underline-offset-4';
  return (
    <footer className="bg-cream text-forest">
      <div className="mx-auto max-w-6xl space-y-3 px-5 py-12">
        <p className="font-serif text-3xl">Havo</p>
        <p>Shahringizdagi ob-havo va havo sifati bir sahifada.</p>
        <p>Ma’lumot manbalari: <a className={link} href="https://open-meteo.com/">Open-Meteo</a> (ob-havo, geokodlash), <a className={link} href="https://open-meteo.com/en/docs/air-quality-api">Open-Meteo Air Quality</a> (CAMS).</p>
        <p className="text-sm">© {new Date().getFullYear()} Havo</p>
      </div>
    </footer>
  );
}
