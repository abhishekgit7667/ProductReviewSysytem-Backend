const db = require("../config/db");

// add reviw

const addReview = (req, res) => {

  const {
    product_id,
    user_id,
    username,
    rating,
    review_text
  } = req.body;

  const sql = `
  INSERT INTO product_review
  (product_id,user_id,username,rating,review_text)
  VALUES (?,?,?,?,?)
  `;

  db.query(
    sql,
    [product_id,user_id,username,rating,review_text],
    (err,result)=>{

      if(err){
        return res.status(500).json({
          message:"Error adding review"
        });
      }

      res.status(201).json({
        message:"Review Added Successfully"
      });

    }
  );
};

// Get all review 
const getReviews = (req,res)=>{

  const sql = `
  SELECT * FROM product_review
  ORDER BY created_at DESC
  `;

  db.query(sql,(err,result)=>{

    if(err){
      return res.status(500).json({
        message:"Error fetching reviews"
      });
    }

    res.json(result);

  });

};

// get review by id 
const getReviewById = (req,res)=>{

  const id = req.params.id;

  const sql = `
  SELECT * FROM product_review
  WHERE review_id=?
  `;

  db.query(sql,[id],(err,result)=>{

    if(err){
      return res.status(500).json({
        message:"Error"
      });
    }

    res.json(result[0]);

  });

};

// update review
const updateReview = (req,res)=>{

  const id = req.params.id;

  const {
    username,
    rating,
    review_text
  } = req.body;

  const sql = `
  UPDATE product_review
  SET username=?,
      rating=?,
      review_text=?
  WHERE review_id=?
  `;

  db.query(
    sql,
    [username,rating,review_text,id],
    (err,result)=>{

      if(err){
        return res.status(500).json({
          message:"Error updating review"
        });
      }

      res.json({
        message:"Review Updated"
      });

    }
  );

};

//delete review 
const deleteReview = (req,res)=>{

  const id = req.params.id;

  const sql = `
  DELETE FROM product_review
  WHERE review_id=?
  `;

  db.query(sql,[id],(err,result)=>{

    if(err){
      return res.status(500).json({
        message:"Error deleting review"
      });
    }

    res.json({
      message:"Review Deleted"
    });

  });

};

module.exports = {
  addReview,
  getReviews,
  getReviewById,
  updateReview,
  deleteReview
};