# Garment preview assets

Each WebP in `public/media/hangers/` is both a texture for the 3D garment and a still preview for browsers without WebGL. These are illustrative samples. The original reference photographs and credits remain available in the product dialog.

The built-in imagegen tool generated three transparent T-shirt sheets. Each sheet uses the shared prompt below followed by one palette. Each of the six cells was exported as a 448 × 512 WebP with the hook centred at x = 224. The T-shirt product IDs in `HangingGarment.tsx` follow the sheet and cell order. The corresponding pattern measurements are in `model.ts`.

## Shared prompt

A single transparent PNG sprite atlas for an interactive fashion catalogue, arranged as an exact 3-column by 2-row grid of SIX individual photorealistic cutout T-shirts, all the same scale. No lines, no labels. Each cell contains ONE complete casual unisex short sleeve crewneck T-shirt hanging naturally from a beautiful solid warm honey maple WOODEN clothes hanger with a prominent round silver metal question-mark hook at the top. Straight-on FRONT view, hanging vertically, facing the camera. Wood of hanger clearly visible between hook and shirt collar. Keep the shape and angle of all hangers and hooks identical. No hanging pole or bar. All hooks aligned, centered exactly over the collars. High end ecommerce studio photography, soft daylight from upper left, realistic micro texture, visible ribbed collars and stitches, soft folds with subtle variation in drape, gentle fabric shadows and loose, natural looking hems. Plain solid colours, no graphics, pockets, text, logos or visible tags. Alpha-transparent background everywhere outside of the silhouettes, no floor, no outer shadows. Fill each cell generously but leave clear transparent gaps between ALL objects with nothing overlapping, including the hooks. Show every sleeve edge, every metal hook and every bottom hem entirely, none touching edges of the image. Landscape 3:2 canvas. Exact colours and order from left to right, top then bottom:

## Sheet 1

Top row: warm ivory heavyweight cotton, deep forest green ringspun cotton, muted burnt terracotta soft cotton. Bottom row: powder blue fine cotton, warm muted ochre gold organic cotton, herbal sage green silky viscose.

## Sheet 2

Top row: muted dusty rose flowing rayon, natural oatmeal lightly creased linen, dark olive moss green textured hemp. Bottom row: deep cobalt blue athletic jersey, petrol teal athletic tee, dark midnight navy smooth nylon.

## Sheet 3

Top row: muted mauve stretch fit, washed slate blue cotton blend, pale soft eucalyptus green cotton blend. Bottom row: charcoal grey heather tri-blend, rich oxblood red stretch jersey, warm cinnamon orange single jersey.

## Shirt, suit and trouser preview assets

The built-in imagegen tool generated two sheets per category. Each prompt used the following base, then the corresponding garment description and one of its two palettes. Each transparent cell was exported as a 448 × 512 WebP in the directory shown below.

A single transparent PNG product sprite atlas for an interactive fashion catalogue. Exactly SIX independent photorealistic product cutouts arranged in a strict grid of 3 equal columns by 2 equal rows. Straight-on FRONT view, all six garments the same cut, same size, vertical and facing camera, full garment from top of hanger hook to bottom hem. Realistic fabric texture, carefully detailed seams, premium ecommerce cutout photos, gentle natural draping, subtle shadows in folds, light from upper left. Each item hangs on its own warm maple wooden hanger with a large SILVER curved question-mark hook, visible and centred on the garment in each grid cell. No hanging pole, no other objects or people, no ties, no labels, no text, no graphics, no logos or branding. Every item including hook shown in full and isolated with transparent gaps on all sides. True alpha transparent background, no shadows outside individual silhouettes. Use maximum height within each cell with all hooks and hems aligned. No touching or overlaps.

### `public/media/hangers/shirts/`

Each cell contains ONE classic men's long sleeved collared button-down shirt, top button undone, natural unrolled full length sleeves extending straight down at the sides, buttoned cuffs, curved shirttail hem. Visible hanger above collar. Square canvas.

1. Top row: crisp white poplin, powder blue cotton, natural flax beige linen. Bottom: muted sage green linen, deep burgundy silk, charcoal grey wool.
2. Top row: navy Oxford, dusty rose cotton, light blue with fine white vertical stripes. Bottom: dark denim western, red and navy flannel checks, seafoam teal cotton.

### `public/media/hangers/suits/`

Each cell contains ONE men's tailored single-breasted 2 button suit jacket, fastened at waist, classic notched lapels, flap pockets, neat long sleeves hanging down at sides. Empty jacket with dark inside lining, no shirt, no tie or pants underneath. Visible hanger above collar. Square canvas.

1. Top row: deep navy worsted wool, textured medium gray wool, warm tan cotton. Bottom: oatmeal natural linen, midnight black silk, dark olive green twill.
2. Top row: midnight navy with classic white pinstripes, grey with windowpane checks, black and white small houndstooth. Bottom: warm brown herringbone tweed, dark burgundy velvet, dusty blue seersucker.

### `public/media/hangers/pants/`

Each cell contains ONE full-length pair of straight leg men's trousers hung by the waistband on a horizontal wooden clip hanger with two small silver clips and a silver question-mark hook. Waistband fastened and flat, both legs fully visible down to the hem, narrow vertical gap between two parallel legs. No belts, no folds over a hanger. Portrait canvas.

1. Top row: warm beige khaki chinos, charcoal gray wool dress trousers, ivory linen. Bottom: earthy olive green, dark navy dress pants, light grey linen.
2. Top row: indigo denim jeans, tobacco brown corduroy, sand heavy canvas carpenter trousers. Bottom: forest green cargo pants, heather gray cotton jersey sweatpants, jet black tailored pants.
