import './SelectStyle.css';
//classnamesライブラリをインストールしてから↓
import cn from 'classnames';

export default function SelectStyle({ mode }) {
  return (
    // mode属性に応じてスタイルクラスを切り替え
    // <div className={`box ${mode === 'light' ? 'light' : 'dark'}`}>
    //   こんにちは、世界！
    // </div>

    <div className={cn('box', mode === 'light' ? 'light' : 'dark')}>
      こんにちは、世界！
    </div>
  );
}