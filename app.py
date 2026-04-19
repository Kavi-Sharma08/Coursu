from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)

CORS(app, resources={
  r"/api/*": {
    "origins": ["*"],
    "methods": ["GET", "POST", "OPTIONS"],
    "allow_headers": ["Content-Type"]
  }
})

# Load our Retrained Model Data
try:
    with open('model.pkl', 'rb') as f:
        model_data = pickle.load(f)
    cv = model_data.get("vectorizer")
    count_matrix = model_data.get("count_matrix")
    df = model_data.get("dataframe")
except Exception as e:
    print(f"Error loading model: {e}")
    cv, count_matrix, df = None, None, None

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({"status": "ok"}), 200

@app.route('/api/categories', methods=['GET'])
def categories():
    if df is None:
         return jsonify({"error": "Model not loaded"}), 500
    try:
        if 'subject' in df.columns:
             cats = df['subject'].unique().tolist()
        elif 'level' in df.columns:
             cats = df['level'].unique().tolist()
        else:
             cats = ["Web Development", "Business Finance", "Musical Instruments", "Graphic Design"]
        return jsonify(cats), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/recommend', methods=['POST'])
def recommend():
    try:
        if not cv or count_matrix is None or df is None:
            return jsonify({"error": "Model not loaded correctly"}), 500

        data = request.get_json() or {}
        interest = data.get("interest", "")
        
        if not interest:
             return jsonify({"error": "No interest provided"}), 400

        user_query = str(interest)
        
        # Vectorize the user query
        user_count = cv.transform([user_query])
        
        # Compute similarity between user query and all courses
        cosine_sim = cosine_similarity(user_count, count_matrix)
        
        # Get top 50 most similar courses so frontend has some data
        similar_courses = list(enumerate(cosine_sim[0]))
        sorted_similar_courses = sorted(similar_courses, key=lambda x: x[1], reverse=True)
        
        top_courses = []
        for itm in sorted_similar_courses[:50]:
            index = itm[0]
            title = df.iloc[index]["course_title"]
            url = df.iloc[index].get("url", f"https://www.google.com/search?q={title} course")
            
            score = itm[1]
            match_percentage = int(score * 100)
            
            platform = "Coursu"
            if 'subject' in df.columns:
                 platform = df.iloc[index]["subject"]
                 
            price = "Paid"
            if 'price' in df.columns or 'is_paid' in df.columns:
                is_paid = df.iloc[index].get("is_paid", df.iloc[index].get("price", "Paid"))
                if str(is_paid).lower() in ['false', '0', 'free', 'true']:
                     price = "Free" if str(is_paid).lower() in ['false', '0', 'free'] else "Paid"

            # fallback for missing URL
            if not isinstance(url, str) or not url.startswith('http'):
                url = f"https://www.google.com/search?q={title} course"
                
            top_courses.append({
                "title": str(title),
                "url": url,
                "match": match_percentage,
                "platform": platform,
                "price": price,
                "description": f"Learn about {title} with high match {match_percentage}%"
            })
            
        return jsonify({"courses": top_courses}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)