# Personal Portfolio & Blog: Presentation Layer

🔗 **Live Project URL:** [https://rei0322.github.io/Personal-Portfolio/](https://rei0322.github.io/Personal-Portfolio/)

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)

## 📌 Project Overview
The presentation layer: Styling a multi-page semantic portfolio with responsive CSS Flexbox, custom design systems, and a mobile-first layout. Developed as part of the [roadmap.sh](https://roadmap.sh/) frontend engineering curriculum, this project focuses on implementing a scalable CSS architecture over a semantic HTML foundation.

This repository marks my progression into full-stack software development, focusing on mastering modern responsive UI design without relying on bloated heavy frameworks.

## 🎨 Design & Layout Architecture

Instead of generic styling, this project implements structured CSS patterns to guarantee responsiveness and cross-device consistency:

* **Mobile-First Workflow:** Styles were written for small viewports first, using media queries to progressively enhance the layout for tablet and desktop viewports.
* **Flexbox Layout Engine:** Leveraged CSS Flexbox to build a fluid navigation bar, a multi-column project grid, and self-aligning form containers.
* **The Box Model & Typography:** Maintained crisp spacing patterns using unified padding, margins, and border rules alongside a curated typography system using Google Fonts.
* **Global Theming System:** Utilized CSS Custom Properties (variables) to maintain a cohesive color palette, making the stylesheet highly maintainable and ready for scale.

## 📂 Multi-Page Interface Structure
The stylesheet dynamically rules over four distinct semantic templates:
1. **Homepage:** A clean, modern introductory view featuring a hero section outlining my technical stack.
2. **Projects:** A responsive card grid displaying my software engineering and automation builds.
3. **Articles:** A structured layout optimized for readability to host technical blogs.
4. **Contact:** A styled, user-friendly communication form built with accessible inputs and layout alignment.

## 🚀 How to Run and Preview Local Changes

Because this project is built using native web standards, you can preview it instantly without any local build pipelines.

**Using WebStorm (Recommended):**
1. Clone the repository: `git clone https://github.com/Rei0322/Personal-Portfolio.git`
2. Open the project folder inside WebStorm.
3. Open `index.html`.
4. Hover over the top right corner of the editor view and click the **Chrome** or **Firefox** icon to spin up WebStorm’s live-reloading built-in server.

## 🔄 Full-Stack Alignment
This UI layer is ready to be transformed into a dynamic application. The HTML form components use standard attributes (`name`, `method="POST"`) to interface seamlessly with a future REST API endpoint, while the project and article elements are modularly structured to accept database-driven JSON models.