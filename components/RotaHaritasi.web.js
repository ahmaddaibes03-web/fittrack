import { Kart, Yazi } from './UI';
import { COLORS } from '../constants/theme';

export default function RotaHaritasi({ route = [] }) {
  return (
    <Kart style={{ backgroundColor: COLORS.blue }}>
      <Yazi bold>GPS Rotası</Yazi>
      <Yazi>Harita mobil uygulamada görüntülenebilir.</Yazi>
      <Yazi>Rota noktası: {route.length}</Yazi>
    </Kart>
  );
}
