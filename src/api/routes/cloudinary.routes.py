import cloudinary
import cloudinary.uploader
from flask import Blueprint, jsonify, request
from flask_cors import CORS

cloud_bp = Blueprint('cloudinary', __name__, url_prefix='/a')
CORS(author_bp)
