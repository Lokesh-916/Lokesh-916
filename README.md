<a href="https://lokie-ai-portfolio.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="art/banner-dark.svg">
    <img src="art/banner-light.svg" width="100%" alt="Lokesh, leaning on a Himalayan 450 with a German Shepherd beside him. I build. I learn. I evolve.">
  </picture>
</a>

I am Lokesh Babu, an AI engineer and a final-year AI and Data Science student at IIITDM Kurnool. I build agents, retrieval systems and the full stack around them, and I like finding out why a system fails before I fix it.

Right now I work at **Forage AI** on agents that pull private equity data out of the web, and on making their answers trustworthy.

[**Portfolio**](https://lokie-ai-portfolio.vercel.app) · [**Ask an AI version of me**](https://lokie-ai-portfolio.vercel.app/chat) · [**LinkedIn**](https://linkedin.com/in/lokeshbabu-kolamala) · [**Email**](mailto:lokeshbabukolamala@gmail.com)

## What I work with

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/stack-dark.svg">
  <img src="art/stack-light.svg" width="100%" alt="Python, PyTorch, LangChain, Hugging Face, FastAPI, TensorFlow, scikit-learn, CrewAI, Ollama, OpenCV, React, TypeScript, Docker, NumPy, Pandas, Flask, Next.js, Node.js, Express, MongoDB, MySQL, Tailwind, Git and Linux circling a sun">
</picture>

## Things I have built

### [MR. Video](https://github.com/Lokesh-916/MR-Video)

**Long video understanding, treated as a big data problem.** A vision model cannot watch a long video in one go. It loses track of who did what, and when.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/cluster-dark.svg">
  <img src="art/cluster-light.svg" width="100%" alt="A long video is cut into clips, shared between two nodes, merged into one story, then used to answer a question">
</picture>

- **Map:** the video is cut into ten-second clips and shared across a two-node cluster, where an 11B vision model describes each one. Speech is transcribed alongside
- **Reduce:** the descriptions are merged, so the same person keeps the same name from the first minute to the last
- **Answer:** a second MapReduce pass finds the scenes that matter to the question, and a third looks at them again closely
- **Result:** 24% less time than my baseline on the same video (761 s to 577 s), and 73.3% on a 15-question test, up from 66.7%

It builds on the MR. Video paper, which is included in the repo.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/tech-mr-video-dark.svg">
  <img src="art/tech-mr-video-light.svg" alt="Python, Ollama, Llama 3.2 Vision, OpenCV, faster-whisper, Linux">
</picture>

### [Case Diary](https://github.com/jahnaviyakkala/case-diary)

**A memory agent that prepares lawyers for their next hearing.** A litigation lawyer in India often carries 80 to 200 live matters, and rebuilds each story from old notes before every hearing.

<a href="https://github.com/jahnaviyakkala/case-diary"><img src="art/case-diary.webp" width="100%" alt="Case Diary listing upcoming hearings"></a>

- Recalls every past hearing in a matter, and how the same judge and opposing counsel behaved in others
- Every line of the brief cites the hearing it came from. A citation that was not actually recalled is dropped
- The demo diary holds 52 matters and 505 hearings. Built with a team

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/tech-case-diary-dark.svg">
  <img src="art/tech-case-diary-light.svg" alt="Python, FastAPI, Hindsight, gpt-oss-120b, Groq">
</picture>

### [ProtoFlow](https://github.com/Lokesh-916/ProtoFlow)

**Turns an app idea into schemas that agree with each other.** Ask a model for a whole app and the screens, API and database rarely match, so ProtoFlow works the way a compiler does.

- Seven stages each do one job and hand over a typed output, so a failure in one does not corrupt the rest
- A validator checks the layers against each other, and only the broken part is repaired
- It asks at least one clarifying question instead of guessing features

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/tech-protoflow-dark.svg">
  <img src="art/tech-protoflow-light.svg" alt="LLM pipelines, Typed schemas">
</picture>

### [SevaSetu](https://github.com/jahnaviyakkala/SevaSetu)

**Catches mistakes in government applications before they are rejected.** Applicants often find out weeks later that a document was missing or a detail did not match. [Try it](https://sevasetu-demo.vercel.app/).

<a href="https://sevasetu-demo.vercel.app/"><img src="art/sevasetu.webp" width="100%" alt="SevaSetu home page"></a>

- Covers ten Andhra Pradesh certificates, with their documents, usual rejection reasons and typical times
- Reads uploads with OCR, fills the form from an ID and flags what is likely to be rejected
- Answers in nine Indian languages, takes voice input, and hands over to a human officer when it is unsure. Built with a team

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/tech-sevasetu-dark.svg">
  <img src="art/tech-sevasetu-light.svg" alt="React, TypeScript, FastAPI, Docker, EasyOCR, AWS Bedrock, Groq">
</picture>

### [Croporia](https://github.com/Lokesh-916/Croporia)

**A farming platform that answers, diagnoses and forecasts.** Advice on disease, weather and prices is scattered, and little of it is specific to Indian farming.

<a href="https://github.com/Lokesh-916/Croporia"><img src="art/croporia.webp" width="100%" alt="Croporia home page"></a>

- The assistant answers from a curated Indian farming knowledge base using retrieval, with 43+ crop profiles
- A photo of a leaf is checked for disease, and a 14-day price forecast suggests whether to hold or sell
- Three services: React, an Express and MongoDB API, and a FastAPI service for the AI. Built with a team

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/tech-croporia-dark.svg">
  <img src="art/tech-croporia-light.svg" alt="React, Express, MongoDB, FastAPI, LangChain, FAISS, Groq">
</picture>

### [Deep Dehazing](https://github.com/karthikpappala/Deep-Dehazing)

**Clears haze from photos without inventing detail.** Built with a team in a datathon, because winter smog in North India makes roads hard to see.

- A U-Net with a MiT-B3 transformer encoder, trained on reconstruction and perceptual loss together
- 20.53 dB PSNR and 0.9109 SSIM, at about 580 ms per image on a CPU

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/tech-dehazing-dark.svg">
  <img src="art/tech-dehazing-light.svg" alt="PyTorch, Flask, U-Net, MiT-B3">
</picture>

### More

| Project | What it does | Built with |
| --- | --- | --- |
| [GPU Kernel Prediction](https://github.com/Lokesh-916/GPU-Kernel-Execution-Time-Prediction) | Predicts how long a GPU kernel takes without running it, from 14 tuning parameters. R² of 0.9994 on log runtime | scikit-learn, XGBoost, Pandas |
| [MelodAI](https://github.com/Lokesh-916/MelodAI) | Describe a mood, get original music | PyTorch, MusicGen, React, Flask |
| [AbleEat](https://github.com/Lokesh-916/AbleEat) | Scans food and flags what is not safe for you, from labels or from 36 kinds of fresh produce | React, Flask, Hugging Face, Google Vision |
| [Speaker Recognition](https://github.com/Lokesh-916/SIC-AI-Project) | Tells who is speaking from one second of audio | TensorFlow, Librosa |
| [AdaptIQ](https://github.com/karthikpappala/AdaptIQ) | Learning paths that adjust to how you are doing | React, Express, MongoDB, Groq |
| [EventHive](https://github.com/Lokesh-916/EventHive) | Runs an event for organizers, volunteers and clients | Node.js, Express, MongoDB, JWT |
| [First Light](https://github.com/Lokesh-916/Job-Search-Agent) | Reads 95 career pages and sends my batch one message each morning with the jobs worth applying to | Python, Telegram, a local LLM |

## Where I have worked

**Forage AI**, AI Developer Intern, Jun 2026 to Jun 2027<br>
I study where extraction agents fail and restructure the workflow around those failures, benchmark current LLMs on real jobs, and catch hallucinated, duplicate and missing entities. Python, AutoGen, SQL.

**Infosys SpringBoard**, AI Intern, Nov 2025 to Jan 2026<br>
Built MelodAI, which turns a described mood into original music, in an eight-week mentored project. PyTorch, MusicGen, Flask.

**Samsung Innovation Campus**, AI Intern, Dec 2024 to Mar 2025<br>
Machine learning and deep learning training, finished with the speaker recognition capstone. TensorFlow, NumPy, Pandas.

## Where I have studied

| | | |
| --- | --- | --- |
| **IIITDM Kurnool** | B.Tech in AI and Data Science | 8.85 CGPA so far |
| **Krishna Chaitanya Junior College, Nellore** | Classes 11 and 12 | 96.5% |
| **Dr. KKR's Gowtham School, Nellore** | Class 10 | 599 / 600 |

## My year

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/year-dark.svg">
  <img src="art/year-light.svg" width="100%" alt="My last year of GitHub contributions, drawn as a mountain with a motorcycle riding over it">
</picture>

Away from the screen it is bikes, mountains, long rides, the gym and Telugu cinema.

> Don't aim to be impressive. Aim to be undeniable.
