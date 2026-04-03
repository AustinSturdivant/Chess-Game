declare module 'stockfish' {
  export interface Stockfish {
    onmessage: (msg: string) => void;
    postMessage: (msg: string) => void;
  }
  
  function Stockfish(): Stockfish;
  export default Stockfish;
}
