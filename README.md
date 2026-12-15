# EmoTrackR – Frontend

A React-based web application for facial emotion recognition, providing an interactive interface for submitting facial images and viewing emotion classification results.

<p align="center">
  <a href="https://emo-track-r.vercel.app/">Live Application</a> ·
  <a href="https://github.com/sarahib37/EmoTrackR-backend">Backend Repository</a>
</p>

---

## 1. Project Overview

EmoTrackR is a computer vision application that explores automated facial emotion recognition using deep learning.

The frontend provides the user-facing interface through which users interact with the system. It communicates with a separately deployed Flask REST API, which processes uploaded images and performs emotion classification using a trained TensorFlow/Keras model.

The application and backend are maintained in separate repositories and deployed independently using Vercel.

**Live Demo:** https://emo-track-r.vercel.app/

## 2. Problem

Facial expressions provide visual cues that can be used in emotion recognition research and applications. However, manually interpreting expressions can be subjective and inconsistent.

EmoTrackR explores the use of machine learning and computer vision to automate the classification of facial expressions through an accessible web interface.

The frontend addresses the interaction layer of this problem by providing a way to submit images, communicate with the prediction API and present the resulting classification.

## 3. Key Features

- **Interactive User Interface:** React-based interface for interacting with the emotion recognition system.
- **API Integration:** Communicates with the Flask backend to submit images for classification.
- **Image Submission:** Supports sending image data to the backend prediction endpoint.
- **Prediction Integration:** Receives and presents classification results returned by the backend.
- **Component-Based Architecture:** Uses reusable React components to organise the application.
- **Responsive Interface:** Provides a web-based interface accessible through modern browsers.

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| React 18 | Frontend application development |
| JavaScript | Application logic |
| Axios | HTTP communication with the backend |
| Redux | Application state management |
| Firebase | Application integration |
| Styled Components | Component-level styling |
| Swiper | Interactive slider functionality |
| Font Awesome | Interface icons |
| React Circular Progressbar | Circular progress visualisation |
| Create React App | Development and production build tooling |
| Vercel | Frontend deployment |

## 5. System Architecture

EmoTrackR uses a decoupled frontend-backend architecture.

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Image Submission]
    C --> D[Axios HTTP Request]
    D --> E[Flask REST API]
    E --> F[TensorFlow/Keras Model]
    F --> G[Emotion Classification]
    G --> H[JSON Response]
    H --> B
    B --> I[Display Prediction]
```

### Application Workflow

1. The user accesses the EmoTrackR web application.
2. The frontend collects the image submitted for analysis.
3. Axios sends the image to the backend prediction endpoint.
4. The Flask API preprocesses the image and passes it to the trained classification model.
5. The backend returns the prediction result.
6. The frontend receives and displays the classification response.

## 6. Repository Structure

```text
EmoTrackR/
│
├── public/
│   └── Static assets
│
├── src/
│   └── Application source code
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

The `src/` directory contains the React application implementation, while `public/` contains static assets served by the application.

## 7. Getting Started

### Prerequisites

- Node.js
- npm
- Git
- Access to the deployed EmoTrackR backend API

### Clone the repository

```bash
git clone https://github.com/sarahib37/EmoTrackR.git

cd EmoTrackR
```

### Install dependencies

```bash
npm install
```

### Configure Backend Connectivity

The frontend communicates with the separately deployed Flask API.

Configure the backend URL using the API configuration already defined in the application.

For local development, ensure the frontend points to the appropriate local or deployed backend address.

Do not commit private credentials or secret configuration values to GitHub.

### Start the development server

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

### Create a production build

```bash
npm run build
```

This generates an optimised production build in the `build/` directory.

## 8. Backend Integration

The frontend communicates with the EmoTrackR backend through its REST API.

**Backend Repository:**  
https://github.com/sarahib37/EmoTrackR-backend

The primary prediction route is:

```http
POST /predict
```

The endpoint accepts image data using `multipart/form-data` and returns the model's emotion classification result.

The backend is responsible for image preprocessing, TensorFlow model inference and classification. The frontend handles user interaction and presentation of the returned result.

## 9. Deployment

The frontend is deployed independently on Vercel.

**Production Application:**

https://emo-track-r.vercel.app/

The frontend communicates with the separately deployed backend API. The production API address must be configured correctly for successful prediction requests.

## 10. Screenshots and Demonstration

Screenshots and a short demonstration of the application will be added here.

Suggested documentation assets:

```text
docs/
├── screenshots/
│   ├── home-page.png
│   ├── image-submission.png
│   └── prediction-result.png
│
└── demo/
    └── emotrackr-demo.mp4
```

Once added, screenshots can be displayed using:

```markdown
![EmoTrackR Application](docs/screenshots/home-page.png)
```

A short screen recording can demonstrate the image submission workflow and the resulting emotion classification.

## 11. Limitations

- Classification is limited to the emotion categories supported by the trained backend model.
- Prediction quality depends on the input image and the model's training and evaluation characteristics.
- The frontend depends on backend availability to perform predictions.
- The application provides model-generated facial expression classifications, not definitive assessments of a person's internal emotional state.

## 12. Future Improvements

- Improve frontend input validation and error handling.
- Add clearer loading and prediction states.
- Improve accessibility and responsive behaviour.
- Provide more informative prediction visualisations.
- Add automated frontend integration tests.
- Improve communication and error reporting between the frontend and backend.

## 13. Related Repository

**Backend:** [EmoTrackR-backend](https://github.com/sarahib37/EmoTrackR-backend)

**Live Application:** [EmoTrackR](https://emo-track-r.vercel.app/)

---

## Author

**Igwe-Benson Izibediomze Sarah**

Computer Science Graduate | Software Developer | Machine Learning Enthusiast

[GitHub Profile](https://github.com/sarahib37)
