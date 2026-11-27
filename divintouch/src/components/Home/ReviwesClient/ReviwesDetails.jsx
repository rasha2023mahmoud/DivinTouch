import styles from "./reviwes.module.css";
const { reviwesCard, reviweDesc, imgSide,
    clientImages, clientText, clientInfo,
    clientLocation, clientInfoRow, styleStarts } = styles;
export default function ReviwesDetails({ reviweDescription, clientImg, clientName, clientCity }) {
    return (
        <div className={reviwesCard}>
            <p className={reviweDesc}>{reviweDescription}</p>
            <div className={clientInfoRow}>
                <div className={imgSide}>
                    <img
                        loading="lazy"
                        decoding="async"
                        className={clientImages} src={clientImg} alt={clientName} />
                </div>
                <div className={clientText}>
                    <h6 className={clientInfo}>{clientName}</h6>
                    <span className={clientLocation}>{clientCity}</span>
                </div>
                <span className={styleStarts} role="img" aria-label="5 out of 5 stars">★★★★★</span>
            </div>
        </div>
    )
}
