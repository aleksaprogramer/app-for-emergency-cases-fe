import { styles } from "./LoadingMessage.styles";

interface Props {
    message?: string;
}

const LoadingMessage = ({ message = "Loading..." }: Props) => {
    return (
        <div className={styles.modalHolder}>
            <div className={styles.modal}>
                <div className={styles.spinner}></div>
                <p className={styles.text}>{ message }</p>
            </div>
        </div>
    )
}

export default LoadingMessage;