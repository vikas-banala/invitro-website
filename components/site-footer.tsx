export default function SiteFooter() {
  return (
    <footer className="bg-invitro-charcoal text-invitro-white py-12 border-t border-invitro-sage/20">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h2 className="text-xl font-bold tracking-wider text-invitro-green mb-4">INVITRO</h2>
          <p className="text-sm text-invitro-sage">Cultivating the Future of Natural Science.</p>
        </div>
        <div>
          <h3 className="font-semibold mb-4 text-invitro-amber">Capabilities</h3>
          <ul className="space-y-2 text-sm text-invitro-sage">
            <li>Plant Tissue Culture</li>
            <li>Mushroom Cultivation</li>
            <li>Botanical Oils</li>
            <li>Nano Gel + Extracts</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-4 text-invitro-amber">Company</h3>
          <ul className="space-y-2 text-sm text-invitro-sage">
            <li>About Us</li>
            <li>Research Process</li>
            <li>Sustainability</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-4 text-invitro-amber">Legal</h3>
          <ul className="space-y-2 text-sm text-invitro-sage">
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-12 pt-8 border-t border-invitro-sage/20 text-sm text-invitro-sage text-center">
        &copy; {new Date().getFullYear()} INVITRO Life Sciences. All rights reserved.
      </div>
    </footer>
  );
}
