import { Link, useParams } from 'react-router-dom';

// Exercise 2: two URL parameters
export default function ReviewDetail() {
  const { productId, reviewId } = useParams();
  return (
    <div>
      <h3>Review {reviewId} for Product {productId}</h3>
      <p className="small">useParams() returns strings: productId = "{productId}", reviewId = "{reviewId}"</p>
      <Link to="/">Go home</Link>
    </div>
  );
}
