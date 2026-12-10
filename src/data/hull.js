import { loadJSON } from '../utils/jsonloader.js';
export class Hull {
    constructor(filename) {
        this.data = loadJSON(`src/data/hull/${filename}.json`);

        this.width = this.data.width;
        this.height = this.data.height;
        this.length = this.data.length;

        this.panels = this.data.panels;
    }

    draw(svg) {
        for (const panel of this.panels.length()) {
            const polygon = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
            polygon.setAttribute("points", panel.points.map(point => `${point.x},${point.y}`).join(" "));
            polygon.setAttribute("fill", panel.fill || "none");
            polygon.setAttribute("stroke", panel.stroke || "black");
            polygon.setAttribute("stroke-width", panel.strokeWidth || 1);
            svg.appendChild(polygon);
        }
    }
}

