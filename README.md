# Commit2Drive project page

Project page of the paper *Commit2Drive: Perception-Grounded Language Decisions as Commitments for Trajectory Planning
in Vision-Language-Action Driving Models* (Zikai Zhang, Hubert P. H. Shum, Toby Breckon; Durham University).

The page: <https://alien-kai.github.io/Commit2Drive-page/> · the paper: [arXiv:2611.34614](https://arxiv.org/abs/2611.34614)

Plain HTML, CSS and JavaScript, without a build step. The two typefaces come from Google Fonts; everything else is in
this repository.

## Files

| Path | Content |
|---|---|
| `index.html` | the page |
| `static/css/style.css` | layout and colours |
| `static/js/main.js` | keeps the two clips of a route on the same frame and plays them while they are in view |
| `static/images/` | figures and tables of the paper (WebP), video posters, favicon, `social.jpg` for link previews |
| `static/videos/` | the overview video and the closed-loop clips (`route<number>_<model>.mp4`) |

The Code button of the page is not a link until the code is released; the comment next to it in `index.html` says how
to turn it into one.

## Preview

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. This simple server cannot jump inside a video; the published page can.
