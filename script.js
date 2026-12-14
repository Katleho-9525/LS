
/* =========================================================
   1. STUDIO CONTACT — EMAIL / INSTAGRAM
   ========================================================= */

// Studio email: fill in once confirmed with the owner.
const EMAIL = "";

// Find the HTML element with the ID "mail".
// Set its destination depending on whether an email exists.
document.getElementById("mail").href = EMAIL
  ? "mailto:" + EMAIL
  : "https://www.instagram.com/lunique_studio_s/";

/* Explanation:
   If EMAIL contains an address, clicking the link opens
   the user's default email application.

   If EMAIL is empty, clicking the link redirects to Instagram.

   ? : is called the ternary operator.
   It works like a shortened if/else statement. */


/* =========================================================
   2. INTERACTIVE WORDMARK — CURSOR-RESPONSIVE SHADOW
   ========================================================= */

// Find the element responsible for displaying the studio logo.
const wm = document.querySelector(".wordmark");

// Listen for pointer movement anywhere on the page.
addEventListener("pointermove", e => {

  // Calculate horizontal cursor position relative to the centre
  // of the screen, then convert the result into an em value.
  wm.style.setProperty(
    "--dx",
    ((e.clientX / innerWidth - .5) * .4) + "em"
  );

  // Calculate vertical cursor position relative to the centre
  // of the screen, then convert the result into an em value.
  wm.style.setProperty(
    "--dy",
    ((e.clientY / innerHeight - .5) * .4) + "em"
  );

});

/* Explanation:
   clientX = horizontal cursor position.
   clientY = vertical cursor position.

   innerWidth = browser viewport width.
   innerHeight = browser viewport height.

   The calculations produce small positive or negative values
   depending on where the cursor is located.

   setProperty() updates CSS custom properties dynamically.

   The CSS can then use --dx and --dy to move the logo shadow.

   This requires your .wordmark CSS to reference those variables. */


/* =========================================================
   3. PORTFOLIO DATA — COLLECTION DEFINITIONS
   ========================================================= */

/* ONE entry per collection.

   title   = Name displayed beneath the collection cover.
   cat     = Category used by the gallery filter.
   tall    = true for a taller gallery cover.
   text    = Description displayed inside the image viewer.
   images  = Paths to all images belonging to the collection.

   IMPORTANT:
   The FIRST image in each images array becomes the cover image.

   To add another image to an existing collection,
   simply add its file path to the images array. */

const COLLECTIONS = [

  {
    title: "This is Lunique Studios",
    cat: "posters",
    tall: true,
    text: "The studio’s opening series.",
    images: ["images/Begin/1.jpg"]
  },

  {
    title: "We are unique",
    cat: "editorial",
    text: "Studio presents: We Are Unique.",
    images: ["images/2.png"]
  },

  {
    title: "Rollyme",
    cat: "posters",
    tall: true,
    text: "",
    images: ["images/rollyme/1.png"]
  },

  {
    title: "Culture",
    cat: "illustration",
    text: "",
    images: ["images/culture/1.png"]
  },

  {
    title: "Fomo",
    cat: "editorial",
    tall: true,
    text: "The Fear of Missing Out.",
    images: ["images/Fomo/1.jpg"]
  },

  {
    title: "Art",
    cat: "photo",
    text: "",
    images: [
      "images/art/1.png",
      "images/art/1111111.png"
    ]
  }

];


/* =========================================================
   4. HTML ELEMENT REFERENCES & INITIAL SETTINGS
   ========================================================= */

// Find the HTML container where portfolio covers will appear.
const wall = document.getElementById("wall");

// Find the dialog element used to display selected collections.
const viewer = document.getElementById("viewer");

// Check whether the user prefers reduced motion.
// This is an accessibility setting in the operating system/browser.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Store the last clicked gallery item.
// This is needed when closing the viewer and reversing its animation.
let lastSlot = null;


/* =========================================================
   5. DYNAMIC GALLERY GENERATION
   ========================================================= */

// Loop through every collection defined in COLLECTIONS.
COLLECTIONS.forEach(c => {

  // Create a figure element to represent one gallery item.
  const fig = document.createElement("figure");

  // Assign the CSS class used to style gallery items.
  fig.className = "piece";

  // Store the collection category as a data attribute.
  // Example: data-c="posters"
  fig.dataset.c = c.cat;


  // Create the container that holds the cover image and title.
  const slot = document.createElement("div");

  // Apply the standard gallery class.
  // If tall is true, also apply the tall CSS class.
  slot.className = "slot" + (c.tall ? " tall" : "");


  // Make the gallery item keyboard-accessible.
  slot.tabIndex = 0;

  // Tell assistive technologies that this element behaves like a button.
  slot.setAttribute("role", "button");

  // Provide an accessible description of the action.
  slot.setAttribute("aria-label", "Open " + c.title);


  // Create a new image element.
  const cover = new Image();

  // Load the first image in the collection as its cover.
  cover.src = c.images[0];

  // Provide alternative text for accessibility.
  cover.alt = c.title;

  // Load the image only when it approaches the visible screen area.
  cover.loading = "lazy";

  // If the image fails to load, remove the broken image element.
  cover.onerror = () => cover.remove();


  // Create the label displayed over the gallery image.
  const label = document.createElement("span");

  // Insert the collection title as text.
  label.textContent = c.title;


  // Insert the image and label into the gallery container.
  slot.append(cover, label);

  // Insert the gallery container into its figure element.
  fig.append(slot);

  // Insert the completed figure into the main gallery wall.
  wall.append(fig);


  // Open the selected collection when the user clicks its cover.
  slot.onclick = () => openC(c, slot);


  // Support keyboard interaction.
  // Enter or Space opens the selected collection.
  slot.onkeydown = e => {

    if (e.key === "Enter" || e.key === " ") {

      // Prevent Space from scrolling the page.
      e.preventDefault();

      // Open the selected collection.
      openC(c, slot);
    }

  };

});


/* =========================================================
   6. POPULATE THE IMAGE VIEWER
   ========================================================= */

// Fill the viewer with the selected collection's information.
function fill(c) {

  // Update the viewer heading with the collection title.
  document.getElementById("vt").textContent = c.title;

  // Update the viewer description.
  document.getElementById("vd").textContent = c.text;

  // Find the container where the collection images will appear.
  const f = document.getElementById("frames");

  // Remove all previously displayed images.
  // This prevents images from the previous collection remaining.
  f.replaceChildren();


  // Loop through every image belonging to this collection.
  c.images.forEach((src, i) => {

    // Create an image element.
    const im = new Image();

    // Assign the image file path.
    im.src = src;

    // Generate descriptive alternative text.
    im.alt = c.title + ", image " + (i + 1);

    // Lazy-load images after the first one.
    if (i > 0) im.loading = "lazy";

    // Insert the image into the viewer's image container.
    f.append(im);

  });


  // Open the HTML dialog as a modal window.
  viewer.showModal();

  // Reset the viewer's scroll position to the top.
  viewer.scrollTop = 0;

}


/* =========================================================
   7. OPEN COLLECTION — VIEW TRANSITION ANIMATION
   ========================================================= */

// Open a collection and optionally animate the transition.
function openC(c, slot) {

  // Remember which gallery item was clicked.
  lastSlot = slot;

  // If view transitions aren't supported, or reduced motion
  // is enabled, open the viewer without animation.
  if (!document.startViewTransition || calm) {
    fill(c);
    return;
  }


  // Give the clicked gallery item a temporary transition name.
  slot.style.viewTransitionName = "col";


  // Start the browser's View Transition API.
  document.startViewTransition(() => {

    // Remove the transition name from the original cover.
    slot.style.viewTransitionName = "";

    // Assign the same transition name to the viewer.
    viewer.style.viewTransitionName = "col";

    // Populate and open the viewer.
    fill(c);

  });

}


/* =========================================================
   8. CLOSE COLLECTION — REVERSE TRANSITION
   ========================================================= */

// Close the viewer and optionally animate back to the cover.
function closeC() {

  // If transitions aren't supported, reduced motion is enabled,
  // or there is no remembered gallery item, simply close the viewer.
  if (!document.startViewTransition || calm || !lastSlot) {
    viewer.close();
    return;
  }


  // Start a transition for closing the viewer.
  const t = document.startViewTransition(() => {

    // Remove the transition name from the viewer.
    viewer.style.viewTransitionName = "";

    // Close the modal dialog.
    viewer.close();

    // Give the original gallery item its transition name again.
    lastSlot.style.viewTransitionName = "col";

  });


  // Wait until the transition finishes.
  t.finished.finally(() => {

    // Remove the temporary transition name.
    lastSlot.style.viewTransitionName = "";

  });

}


/* =========================================================
   9. VIEWER CLOSE CONTROLS
   ========================================================= */

// Find the close button and connect it to the close function.
document.getElementById("close").onclick = closeC;


// Detect clicks on the dialog background.
viewer.addEventListener("click", e => {

  // If the user clicks outside the viewer content,
  // close the dialog.
  if (e.target === viewer) closeC();

});


// Listen for the dialog's close event.
// Clean up any remaining transition styling.
viewer.addEventListener("close", () => {
  viewer.style.viewTransitionName = "";
});


/* =========================================================
   10. PORTFOLIO CATEGORY FILTERS
   ========================================================= */

// Find all buttons carrying the data-f attribute.
const buttons = document.querySelectorAll("[data-f]");


// Add a click event to every filter button.
buttons.forEach(b => b.onclick = () => {

  // Update the active state of every filter button.
  // The clicked button becomes active.
  // All other buttons become inactive.
  buttons.forEach(x =>
    x.setAttribute("aria-pressed", x === b)
  );


  // Loop through all gallery items.
  document.querySelectorAll(".piece").forEach(p => {

    // Hide items that don't match the selected category.
    //
    // If the selected filter is "all", show everything.
    // Otherwise, compare the selected filter with the item's category.
    p.hidden = b.dataset.f !== "all" && p.dataset.c !== b.dataset.f;

  });

});
