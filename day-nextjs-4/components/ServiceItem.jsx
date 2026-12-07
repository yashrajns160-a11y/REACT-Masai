
export default function ServiceItem({ serviceName }) {
    if (typeof window === "undefined") {
        console.log("RUnning ServiceItem as a Server COmponent");
    } else {
        console.log("RUnning ServiceItem as a Client COmponent")
    }

    return (
        <>
            <p style={{ display: "none" }}>ServiceItem Para</p>
            <li>{serviceName}</li>
        </>
    )
}