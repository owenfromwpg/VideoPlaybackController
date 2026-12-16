"use strict";

// Turns a theme colour (a CSS string or an [r,g,b] array) into [r,g,b], or null if unreadable.
function parseColor(value){
	if(!value)return null;
	if(Array.isArray(value))return value.slice(0,3).map(Number);
	const probe=document.createElement("span");
	probe.style.color=value;
	if(!probe.style.color)return null;
	document.body.appendChild(probe);
	const parts=getComputedStyle(probe).color.match(/[\d.]+/g);
	probe.remove();
	if(!parts||parts.length<3)return null;
	if(parts.length>3&&Number(parts[3])===0)return null;
	return parts.slice(0,3).map(Number);
}

const brightness=rgb=>(0.299*rgb[0]+0.587*rgb[1]+0.114*rgb[2])/255;
const rgbCss=rgb=>`rgb(${rgb.join(",")})`;

// Applies "light", "dark" or "auto" to an element.
function applyTheme(el,setting){
	["--background-color","--text-color","--popup-border"].forEach(p=>el.style.removeProperty(p));
	if(setting!=="auto"){
		el.className=setting;
		return Promise.resolve();
	}
	// Automatic follows Firefox's own light/dark setting.
	const systemDark=window.matchMedia("(prefers-color-scheme: dark)").matches;
	el.className=systemDark?"dark":"light";
	// Use the theme's popup colours only if they agree with that setting.
	return browser.theme.getCurrent().then(theme=>{
		const c=(theme&&theme.colors)||{};
		const popup=parseColor(c.popup),
			popupText=parseColor(c.popup_text);
		if(popup&&popupText&&(brightness(popup)<0.5)===systemDark){
			el.style.setProperty("--background-color",rgbCss(popup));
			el.style.setProperty("--text-color",rgbCss(popupText));
			const border=parseColor(c.popup_border);
			if(border)el.style.setProperty("--popup-border",rgbCss(border));
		}
	}).catch(()=>{});
};