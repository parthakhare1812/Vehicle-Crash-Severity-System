import logging
import os


# =====================================================
# CREATE LOG DIRECTORY
# =====================================================

BASE_DIR = os.path.dirname(
    os.path.dirname(
        os.path.dirname(os.path.abspath(__file__))
    )
)

LOG_DIR = os.path.join(
    BASE_DIR,
    "logs"
)

os.makedirs(LOG_DIR, exist_ok=True)


# =====================================================
# LOG FILE PATH
# =====================================================

LOG_FILE = os.path.join(
    LOG_DIR,
    "backend.log"
)


# =====================================================
# LOGGER CONFIGURATION
# =====================================================

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
    handlers=[
        logging.FileHandler(LOG_FILE),
        logging.StreamHandler()
    ]
)


# =====================================================
# LOGGER INSTANCE
# =====================================================

logger = logging.getLogger(
    "vehicle_crash_backend"
)