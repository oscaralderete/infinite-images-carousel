class WpeImagesCarousel extends HTMLElement {
	constructor() {
		super();

		let totalWidth = 0;
		const shadow = this.attachShadow({
				mode: "open",
			}),
			speed = parseFloat(this.getAttribute("data-speed")) || 10,
			height = parseFloat(this.getAttribute("data-height")) || 120,
			padding = parseInt(this.getAttribute("data-padding")) || 10,
			imgs = this.querySelectorAll("img"),
			wrapper = document.createElement("div"),
			track = document.createElement("div"),
			style = document.createElement("style"),
			appendContent = (img, toClone = false) => {
				const a = document.createElement("a");

				if (toClone) {
					const clone = img.cloneNode(true);
					a.appendChild(clone);
				} else {
					a.appendChild(img);
				}

				a.href = img.getAttribute("data-href") || "#";
				a.target = img.getAttribute("data-target") || "_self";

				track.appendChild(a);
			};

		wrapper.classList.add("wrapper", "wpe-carousel");

		track.classList.add("track");

		// Wait for images to load
		Promise.all(
			Array.from(imgs).map(
				(img) =>
					new Promise((resolve) => {
						if (img.complete) {
							resolve(img);
						} else {
							img.onload = () => resolve(img);
							img.onerror = () => resolve(img);
						}
					})
			)
		).then((loadedImgs) => {
			// Append original images and measure widths
			loadedImgs.forEach((img) => {
				appendContent(img);

				// Calculation of total each image width
				const w =
					(height * img.naturalWidth) / img.naturalHeight + padding;

				totalWidth += w;
			});

			// This CSS animation requires duplicate the images
			loadedImgs.forEach((img) => {
				appendContent(img, true);
			});

			style.textContent = `:host{--wpe-bg-color:white;--wpe-margin-top:0;--wpe-margin-bottom:0;--wpe-box-shadow:0 10px 20px -5px rgba(0, 0, 0, 0.125);--wpe-lateral-shadow-width:200px;} @-webkit-keyframes scroll{0%{transform:translateX(0);} 100%{transform:translateX(-${totalWidth}px);}} @keyframes scroll{0%{transform:translateX(0);} 100%{transform:translateX(-${totalWidth}px);}} .wpe-carousel{background:var(--wpe-bg-color);box-shadow:var(--wpe-box-shadow);height:${
				height + 2 * padding
			}px;margin-left:auto;margin-right:auto;margin-top:var(--wpe-margin-top);margin-bottom:var(--wpe-margin-bottom);overflow:hidden;position:relative;&::before, &::after{background:linear-gradient(to right, var(--wpe-bg-color) 0%, transparent 100%);content:"";height:${
				height + 2 * padding
			}px;position:absolute;width:var(--wpe-lateral-shadow-width);z-index:2;} &::after{right:0;top:0;transform:rotateZ(180deg);} &::before{left:0;top:0;}>.track{-webkit-animation:scroll ${speed}s linear infinite;animation:scroll ${speed}s linear infinite;display:flex;width:${
				totalWidth / 2
			}px;>a{img{display:block;height:${height}px;width:auto;margin:${padding}px ${
				padding / 2
			}px;}}}}`;

			shadow.appendChild(style);
			wrapper.appendChild(track);
			shadow.appendChild(wrapper);
		});
	}
}

customElements.define("wpe-images-carousel", WpeImagesCarousel);
