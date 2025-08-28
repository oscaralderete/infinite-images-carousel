/*!
Developed by Oscar Alderete
@author: Oscar Alderete <oscaralderete@gmail.com>
@website: https://oscaralderete.com
*/
document.addEventListener("alpine:init", () => {
	Alpine.data("app", () => ({
		show: false,
		openModal(num) {
			this.show = true;

			setTimeout(() => {
				let ces = document.querySelectorAll(".example"),
					ts = document.querySelectorAll(".template");

				if (ces) {
					const img = ts[num].innerHTML;
					let html = ces[num].innerHTML
						.replace(/[\t\n\r]+/g, "")
						.replace(/></, `>${img}<`)
						.replace(/</g, "&lt;")
						.replace(/>/g, "&gt;")
						.replace(/[\t]+/g, "")
						.replace(/&lt;img/, "\t&lt;img")
						.replace(/ src=/, "\r\t\tsrc=")
						.replace(/ data-href/, "\r\t\tdata-href")
						.replace(/ data-target/, "\r\t\tdata-target")
						.replace(/ alt=/, "\r\t\talt=")
						.replace(/ class=/, "\r\tclass=")
						.replace(/ data-speed/, "\r\tdata-speed")
						.replace(/ data-height/, "\r\tdata-height")
						.replace(/ data-padding/, "\r\tdata-padding")
						.replace(
							/&lt;\/wpe-images/,
							"\t<span class='detail'>...as many images as you need...</span>\r&lt;/wpe-images"
						)
						.replace(/\.yellow/, "\r\t.yellow")
						.replace(/\.cars/, "\r\t.cars")
						.replace(/--wpe-/g, "\r\t\t--wpe-")
						.replace(/\}/g, "\r\t}")
						.replace(/&lt;\/style/, "\r&lt;style");

					document.getElementById("source-code").innerHTML = html;
				}
			}, 200);
		},
	}));
});
