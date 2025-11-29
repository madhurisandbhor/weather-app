const SortIconComponent = ({ color = "black", size = '24px', ...rest }) => (
    <svg
        width={size}
        height={size}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        {...rest}
    >
        <path
            fill={color}
            fillRule="evenodd"
            d="M7 8.5a1 1 0 0 0-.707 1.707l5 5a1 1 0 0 0 1.414 0l5-5A1 1 0 0 0 17 8.5H7Z"
            clipRule="evenodd"
        />
    </svg>
)
export default SortIconComponent;