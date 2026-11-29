REALM WORLD / GitHub Pages
1. Extract this archive. Upload its contents (not the ZIP itself) to the
   GitHub Pages publishing folder. Keep the subfolders intact.
2. Add your rigged zoe-v2.glb alongside index.html in that same folder.
3. Open the GitHub Pages URL. This build uses HTTPS, not file://.
   Three.js r187, GLTFLoader, DRACOLoader and Meshopt load from jsDelivr.
   Zoe first tries the repo copy; if that fails it tries the existing jsDelivr mirror.
4. On iPad: left thumbstick to move, Jump on the right, and drag the open
   view to look around. On desktop: WASD/arrows, Shift to sprint, Space to jump.
5. Walking/Running use clips from the export. If there is no embedded Idle,
   the Mixamo upper arms and spine use a relaxed, breathing idle when present.
   No local Zoe GLB is bundled. If both model URLs fail, the map is still
   available; the Zoe character itself is not replaced by a placeholder.

The GitHub Pages version is separate from the earlier double-click offline file.
