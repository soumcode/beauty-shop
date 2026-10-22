export default function ApplicationLogo(props) {
    return (
        <img
            src="/logo.png"
            alt="Beauty Shop Logo"
            {...props}
            className={`h-10 w-auto object-contain ${props.className || ''}`}
        />
    );
}
