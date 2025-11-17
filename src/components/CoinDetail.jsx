import { useEffect, useState } from "react";
import { useParams } from "react-router";
import CoinChart from "./CoinChart"
import "../App.css";

const API_KEY = import.meta.env.VITE_APP_API_KEY;

function CoinDetail() {
    const { symbol } = useParams();
    const [fullDetails, setFullDetails] = useState(null);

    useEffect(() => {
        const getCoinDetail = async () => {
            const details = await fetch(
                `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${symbol}&tsyms=USD&api_key=${API_KEY}`
            );
            const description = await fetch(
                `https://min-api.cryptocompare.com/data/all/coinlist?fsym=${symbol}&api_key=${API_KEY}`
            );

            const detailsJson = await details.json();
            const descripJson = await description.json();

            const coinData = descripJson.Data?.[symbol] || null;

            setFullDetails({
                numbers: detailsJson.DISPLAY?.[symbol]?.USD || null,
                textData: coinData
            });
        };

        getCoinDetail().catch(console.error);
    }, [symbol]);

    return (
        <div className="whole-page">
            {fullDetails?.textData && (
                <div>
                    <h1 className="coin-detail-title">
                        {fullDetails.textData.CoinName || fullDetails.textData.Name || symbol}
                    </h1>
                    {fullDetails.numbers?.IMAGEURL && (
                        <img 
                            className="images coin-detail-image" 
                            src={`https://www.cryptocompare.com${fullDetails.numbers.IMAGEURL}`}
                            alt={symbol}
                        />
                    )}
                    {fullDetails.textData.Description && (
                        <p className="coin-detail-description">
                            {fullDetails.textData.Description}
                        </p>
                    )}
                </div>
            )}
            {fullDetails?.numbers && (
                <table className="coin-detail-table">
                    <tbody>
                        <tr>
                            <th>Price</th>
                            <td>{fullDetails.numbers.PRICE || "N/A"}</td>
                        </tr>
                        <tr>
                            <th>Market Cap</th>
                            <td>{fullDetails.numbers.MKTCAP || "N/A"}</td>
                        </tr>
                        <tr>
                            <th>Volume (24h)</th>
                            <td>{fullDetails.numbers.VOLUME24HOUR || "N/A"}</td>
                        </tr>
                        <tr>
                            <th>Open (24h)</th>
                            <td>{fullDetails.numbers.OPEN24HOUR || "N/A"}</td>
                        </tr>
                        <tr>
                            <th>High (24h)</th>
                            <td>{fullDetails.numbers.HIGH24HOUR || "N/A"}</td>
                        </tr>
                        <tr>
                            <th>Low (24h)</th>
                            <td>{fullDetails.numbers.LOW24HOUR || "N/A"}</td>
                        </tr>
                        <tr>
                            <th>Change (24h)</th>
                            <td>{fullDetails.numbers.CHANGE24HOUR || "N/A"}</td>
                        </tr>
                        {fullDetails.textData && (
                            <>
                                <tr>
                                    <th>Symbol</th>
                                    <td>{fullDetails.textData.Symbol || symbol}</td>
                                </tr>
                                {fullDetails.textData.WebsiteUrl && (
                                    <tr>
                                        <th>Website</th>
                                        <td>
                                            <a href={fullDetails.textData.WebsiteUrl} target="_blank" rel="noopener noreferrer" className="coin-detail-link">
                                                {fullDetails.textData.WebsiteUrl}
                                            </a>
                                        </td>
                                    </tr>
                                )}
                            </>
                        )}
                    </tbody>
                </table>
            )}
            // conditional rendering of the CoinChart component ONLY if the symbol exists.
            {symbol && <CoinChart symbol={symbol} market="USD" />}
        </div>
    );
}

export default CoinDetail;