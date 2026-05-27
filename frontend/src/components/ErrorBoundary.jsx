import React from "react";


// =====================================================
// ERROR BOUNDARY
// =====================================================

export default class ErrorBoundary extends React.Component {

    constructor(props) {

        super(props);

        this.state = {

            hasError: false
        };
    }


    // =================================================
    // ERROR DETECTION
    // =================================================

    static getDerivedStateFromError() {

        return {

            hasError: true
        };
    }


    componentDidCatch(error, errorInfo) {

        console.error(

            "Application Error:",
            error,
            errorInfo
        );
    }


    // =================================================
    // UI
    // =================================================

    render() {

        if (this.state.hasError) {

            return (

                <div style={{

                    minHeight: "100vh",

                    background: "#000",

                    color: "#fff",

                    display: "flex",

                    alignItems: "center",

                    justifyContent: "center",

                    flexDirection: "column",

                    gap: "20px",

                    fontFamily: "sans-serif"
                }}>

                    <h1 style={{

                        fontSize: "60px",

                        fontWeight: "900"
                    }}>

                        Something went wrong

                    </h1>

                    <p style={{

                        color: "#999",

                        fontSize: "20px"
                    }}>

                        Enterprise dashboard crashed.

                    </p>

                    <button

                        onClick={() =>
                            window.location.reload()
                        }

                        style={{

                            padding: "15px 30px",

                            borderRadius: "12px",

                            border: "none",

                            background: "red",

                            color: "white",

                            fontWeight: "bold",

                            cursor: "pointer"
                        }}
                    >

                        Reload Application

                    </button>

                </div>
            );
        }

        return this.props.children;
    }
}