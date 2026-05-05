# CareTrack PMS 🏥

CareTrack is a high-performance, premium Patient Management System (PMS) built with Django and HTMX. It provides clinical staff with a streamlined, SPA-like experience for managing multiple clinics, tracking patient status, and monitoring clinical metrics through a real-time dashboard.

![CareTrack Dashboard](https://github.com/user-attachments/assets/placeholder-dashboard)

## ✨ Features

- **Dynamic Dashboard**: Real-time visualization of clinic performance, admission trends, and recent patient activity using Chart.js.
- **HTMX-Powered Navigation**: Seamless, zero-reload navigation across the entire application for a modern Single Page Application (SPA) feel.
- **Multi-Clinic Support**: Specialized views and filters to manage patients across different physical locations.
- **Premium UI/UX**:
  - **Dark Mode**: Personalized theme support based on user profile preferences.
  - **Toast Notifications**: Interactive feedback for clinical actions.
  - **Search & Filter**: High-speed patient searching with filter persistence.
  - **Mobile Responsive**: Fully adaptive design for tablets and mobile devices.
- **Clinical Profiles**: Extended user profiles for medical staff including specialty tracking and office locations.

## 🛠 Tech Stack

- **Backend**: Python 3.13+, Django 6.0+
- **Frontend**: HTMX (AJAX-based interactivity), Vanilla CSS (Custom Design System), JavaScript (ES6+)
- **Charts**: Chart.js for clinical analytics.
- **Tooling**: Ruff (Linting & Formatting), Pillow (Image Handling).
- **Database**: SQLite (Development) / PostgreSQL (Recommended for Production).

## 🚀 Getting Started

### Prerequisites

- Python 3.13 or higher
- Pip (Python Package Manager)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/bantoinese83/pms-django.git
   cd pms-django
   ```

2. **Set up a Virtual Environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Run Migrations**:
   ```bash
   python manage.py migrate
   ```

5. **Create a Superuser** (to access the admin):
   ```bash
   python manage.py createsuperuser
   ```

6. **Start the Development Server**:
   ```bash
   python manage.py runserver
   ```

The application will be available at `http://127.0.0.1:8000/`.

## 🧪 Development & Quality

This project uses **Ruff** for strict linting and formatting compliance.

**Run Linter**:
```bash
ruff check .
```

**Auto-format Code**:
```bash
ruff format .
```

## 📂 Project Structure

- `core/`: Base application, user profile logic, and global template tags.
- `patients/`: Patient management, registration workflows, and search logic.
- `dashboard/`: Analytics engine and clinical reporting views.
- `static/`:
  - `css/style.css`: Custom CSS variables and design system.
  - `js/main.js`: HTMX event listeners and global UI interactions.
  - `js/charts.js`: Dashboard visualization logic.

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
