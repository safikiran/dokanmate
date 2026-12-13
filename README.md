DokanMate ([https://safikiran.github.io/dokanmate/](https://safikiran.github.io/dokanmate/)) 
is an offline-first Progressive Web App (PWA) built for local shopkeepers to scan barcodes, 
track stock and expiry dates, generate UPI QR codes, maintain a customer mobile database, 
and share receipts over WhatsApp.   
1. Installing DokanMate on Different Device
   sBecause DokanMate is a Progressive Web App hosted over HTTPS, you can install it directly
   from your browser without an app store.

   Android (Google Chrome)
   Open [https://safikiran.github.io/dokanmate/](https://safikiran.github.io/dokanmate/) in Chrome.
   Tap the three-dot menu (⋮) in the top-right corner.Tap Add to Home screen or Install app, then confirm Install.
   Launch DokanMate from your home screen or app drawer.

   iPhone / iPad (Safari)Open [https://safikiran.github.io/dokanmate/](https://safikiran.github.io/dokanmate/) in Safari.
   Tap the Share button (square with an upward arrow) at the bottom or top bar.
   Scroll down and tap Add to Home Screen, then tap Add.
   Open DokanMate from your home screen.

   Windows / macOS / ChromeOS (Chrome or Edge)
   Open [https://safikiran.github.io/dokanmate/](https://safikiran.github.io/dokanmate/) in Chrome or Edge.
   Click the Install icon in the address bar (or open the browser menu and select Cast, save, and share → Install page as app... / Apps → Install this site as an app).
   Launch DokanMate as a standalone window from your desktop or app launcher.

   Open the app once with an active internet connection and refresh so the browser service worker caches the latest version.

   2. First-Time Setup with Example Inventory
      Before billing customers, configure your shop details and load a starter set of items so you can test scanning
      and checkout right away.

      Step A: Configure Shop Details
      Switch to the Shop Setup tab.Enter your Shop Name and UPI ID (for example, yourshop@okaxis).
      Choose your Default WhatsApp Bill Format (PNG Image Receipt, PDF Document Receipt, or Plain Text Message)
      and check whether to embed the UPI payment QR on PNG/PDF receipts.
      Tap Save Settings.

      Step B: Load Example Inventory (Two Ways)
      Option 1: Import a Starter JSON File (Fastest for Bulk Items)
      Save the snippet below as dokanmate-example-inventory.json, 
      to Shop Setup → Offline Data Backup & Starter Catalog, tap Import / Restore (.json),
      and select the file:

      3. How to Use the Stock & Expiry Tab
         The Stock & Expiry tab manages your shop's saved catalog (dm_inventory)
         and flags items that are near expiry or already expired:

         Add or Update Items: Enter or scan a barcode in Add / Update Item.
         If the barcode is already in your stock, its saved name, price, quantity, and expiry date load
         into the form so you can update them.

         Auto-Fill Barcode Details: Tap Auto-Fill (or scan a new barcode while on the Stock & Expiry tab) to
         check your saved inventory first, then the built-in offline catalog, and then online barcode databases
         (Open Food Facts and Open Beauty Facts) if internet is available.
         Duplicate Name Guard: If you save a new barcode whose normalized name closely matches an existing item,
         DokanMate warns you so you can either save it as a separate pack/barcode or jump straight to editing the
         existing entry.

         Expiry Status Badges & Alert Banner: Items expiring within 7 days show a warning badge (Expires in Xd),
         expired items show EXPIRED, and a top alert banner notifies you whenever one or more
         items need attention.

         Editing Stock: Tap Edit next to any item in Saved Inventory to scroll back to the top
         form and modify its price, stock count, or expiry date.

      4. How to Use the Billing Tab
         The Billing & Scan tab handles live checkout, ad-hoc/unknown items,
         UPI QR payment, customer lookup, and WhatsApp receipts:

         Scan or Type Barcodes:
         Tap Start Camera to scan product barcodes with the rear camera,
         or type a barcode into the box and tap OK. Recognized items are added to
         Current Bill (scanning again increments the quantity) with voice/beep feedback.

         Quick-Add Items Not Yet in Stock:
         If you scan or enter a barcode that is not in Saved Inventory,
         DokanMate opens the Item Not in Stock — Quick Add to Bill card right on the billing screen.
         It looks up the product name from the built-in catalog or online databases, lets you
         enter Price (₹) and Qty, and lets you either Add to Bill Only or Add & Save Stock (or check Also save to shop inventory).

         Adjust Quantities or Clear Bill:
         Use the − button on a line item to reduce quantity or remove it, or tap
         Clear to reset the bill and customer field.

         Customer Mobile Database & Dropdown:
         Click or type in the Customer mobile or name... field
         to filter saved numbers from dm_customers in a dropdown list.
         If you enter a valid new mobile number that isn't saved yet, a prompt
         lets you save it to the database (with an optional customer name).

         Send WhatsApp Receipt:
         Choose PNG Receipt + QR, PDF Receipt + QR, or Text Only, toggle
         Include UPI QR, and tap Send WhatsApp (or the bottom bar's WhatsApp button) to share the receipt.

         Show UPI QR & Complete Sale:
         Tap Show UPI QR (or UPI QR in the bottom bar) to display a scannable UPI payment QR
         for the exact bill total. Once paid, tap Payment Received (Deduct Stock) to
         subtract sold quantities from inventory, update customer visit counts, and clear the bill.

      
