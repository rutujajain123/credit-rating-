import React from 'react';

function RightSection({ imageURL, productName, productDescription, learnMore }) {
    return (
        <div className="container my-5"> {/* Vertical spacing for CibilView sections */}
            <div className="row align-items-center"> {/* Align image and text vertically */}
                <div className="col-6 p-4 order-md-2"> {/* Image on the right for desktop */}
                    <img src={process.env.PUBLIC_URL + imageURL} alt={productName} />
                </div>
                <div className="col-6 p-3"> {/* Text section */}
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    <div>
                        <a href={learnMore}>
                            Learn More about {productName} <i className="fa fa-long-arrow-right" style={{ color: "blue" }}></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RightSection;
