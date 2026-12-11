import { useRouter } from 'expo-router';
import { useActivities } from '../../hooks/useFitTrack';
import { enUzunSeri } from '../../constants/badges';
import { sureFormatla, sayiFormatla } from '../../utils/calculations';
import { Sayfa, Baslik, Yazi, Kart, Buton, Yukleniyor } from '../../components/UI';
import { COLORS } from '../../constants/theme';

export default function Rekorlar() {
  const router = useRouter();
  const { data: activities, loading, error } = useActivities();
  const duration = Math.max(0, ...activities.map(item => item.duration || 0));
  const distance = Math.max(0, ...activities.map(item => item.distance || 0));
  const days = {};
  for (const item of activities) {
    if (item.date) days[item.date] = (days[item.date] || 0) + (item.steps || 0);
  }
  const steps = Math.max(0, ...Object.values(days));
  const streak = enUzunSeri(activities);
  if (loading) return <Yukleniyor />;
  return (
    <Sayfa>
      <Baslik>Kişisel rekorlarım</Baslik>
      {error && <Yazi style={{ color: COLORS.danger }}>Veriler yüklenemedi.</Yazi>}
      <Kart style={{ backgroundColor: COLORS.lavender }}>
        <Yazi>En uzun aktivite süresi</Yazi><Yazi bold>{sureFormatla(duration)}</Yazi>
      </Kart>
      <Kart style={{ backgroundColor: COLORS.blue }}>
        <Yazi>En uzun mesafe</Yazi><Yazi bold>{distance.toFixed(2)} km</Yazi>
      </Kart>
      <Kart style={{ backgroundColor: COLORS.rose }}>
        <Yazi>En yüksek günlük adım</Yazi><Yazi bold>{sayiFormatla(steps)}</Yazi>
      </Kart>
      <Kart style={{ backgroundColor: COLORS.peach }}>
        <Yazi>En uzun aktivite serisi</Yazi><Yazi bold>{streak} gün</Yazi>
      </Kart>
      <Buton baslik="İstatistiklere Dön" onPress={() => router.navigate('/istatistik')} />
    </Sayfa>
  );
}
