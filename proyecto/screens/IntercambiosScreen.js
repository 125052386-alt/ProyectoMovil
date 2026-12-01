import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';


const PESTANAS_FILTRO = [
  { id: 'todos', etiqueta: 'Todos (4)', activo: true },
  { id: 'solicitados', etiqueta: 'Que Yo Solicité (2)', activo: false },
  { id: 'prestados', etiqueta: 'Que Yo Presto (2)', activo: false },
];

const SERVICIOS_SOLICITADOS = [
  {
    id: 'sol-1',
    proveedor: 'Karen Hernandez',
    iniciales: 'KH',
    colorAvatar: '#0FAD76',
    calificacion: '4.8 ★',
    servicio: 'Clases de Guitarra & Teoría',
    horario: 'Viernes, 16:00',
    horas: '2 Horas',
    horasEnCustodia: '2h en custodia',
    estado: 'Aceptado',
    tipoEstado: 'confirmado',
    rol: 'Tú eres el solicitante',
  },
  {
    id: 'sol-2',
    proveedor: 'Leonel Garcia',
    iniciales: 'LG',
    colorAvatar: '#EC4899',
    calificacion: '4.9 ★',
    servicio: 'Clases de Pintura Acrílica',
    horario: 'Sábado, 11:00',
    horas: '1 Hora',
    horasEnCustodia: '1h en custodia',
    estado: 'Esperando Aceptación',
    tipoEstado: 'pendiente',
    rol: 'Tú eres el solicitante',
  },
];

const SERVICIOS_PRESTADOS = [
  {
    id: 'pres-1',
    solicitante: 'Tony Ramirez',
    iniciales: 'TR',
    colorAvatar: '#F59E0B',
    calificacion: '5.0 ★',
    servicio: 'Ayuda con Programación & React',
    horario: 'Hoy, 17:00',
    horas: '2 Horas',
    horasAGanar: '+2 Horas',
    estado: 'En Curso',
    tipoEstado: 'activo',
    rol: 'Tú eres el proveedor',
  },
  {
    id: 'pres-2',
    solicitante: 'Dani Ramirez',
    iniciales: 'DR',
    colorAvatar: '#2563EB',
    calificacion: '4.7 ★',
    servicio: 'Configuración y Redes Wi-Fi',
    horario: 'Mañana, 10:30',
    horas: '1 Hora',
    horasAGanar: '+1 Hora',
    estado: 'Agendado',
    tipoEstado: 'confirmado',
    rol: 'Tú eres el proveedor',
  },
];

export default function IntercambiosScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.contenedorCabecera}>
        <View style={styles.filaSuperior}>
          <TouchableOpacity style={styles.botonRetroceso} activeOpacity={0.7}>
            <Text style={styles.flechaRetroceso}>‹</Text>
          </TouchableOpacity>
          <View style={styles.columnaTitulo}>
            <Text style={styles.tituloPrincipal}>Intercambios y Créditos</Text>
            <Text style={styles.subtituloPrincipal}>Módulo Usuario</Text>
          </View>
        </View>

        <View style={styles.insigniaVerificada}>
          <Text style={styles.textoInsignia}>Activo</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.tarjetaBilletera}>
          <Text style={styles.etiquetaBilletera}>SALDO DISPONIBLE</Text>
          <View style={styles.filaSaldoPrincipal}>
            <Text style={styles.montoHoras}>14</Text>
            <Text style={styles.unidadHoras}>Horas de Crédito</Text>
          </View>

          <View style={styles.filaSubmetricas}>
            <View style={styles.columnaMetrica}>
              <Text style={styles.etiquetaSubmetrica}>En Custodia</Text>
              <Text style={styles.valorSubmetrica}>3 Horas</Text>
            </View>

            <View style={styles.separadorMetricas} />

            <View style={styles.columnaMetrica}>
              <Text style={styles.etiquetaSubmetrica}>Aportadas</Text>
              <Text style={styles.valorSubmetrica}>28 Horas</Text>
            </View>

            <View style={styles.separadorMetricas} />

            <View style={styles.columnaMetrica}>
              <Text style={styles.etiquetaSubmetrica}>Recibidas</Text>
              <Text style={styles.valorSubmetrica}>14 Horas</Text>
            </View>
          </View>
        </View>

        <View style={styles.contenedorPestanas}>
          {PESTANAS_FILTRO.map((pestana) => (
            <TouchableOpacity
              key={pestana.id}
              style={[
                styles.botonPestana,
                pestana.activo && styles.botonPestanaActiva,
              ]}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.textoPestana,
                  pestana.activo && styles.textoPestanaActiva,
                ]}
              >
                {pestana.etiqueta}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.seccionBloque}>
          <View style={styles.filaTituloConContador}>
            <View>
              <Text style={styles.tituloSeccion}>Servicios que Yo Solicité</Text>
              <Text style={styles.subtituloSeccion}>
                Consumen las 3 Horas en custodia de tu billetera
              </Text>
            </View>
            <View style={styles.insigniaContadorSolicitados}>
              <Text style={styles.textoContadorSolicitados}>2 Solicitados</Text>
            </View>
          </View>

          {SERVICIOS_SOLICITADOS.map((solicitud) => (
            <View key={solicitud.id} style={styles.tarjetaIntercambio}>
              <View style={styles.cabeceraIntercambio}>
                <View
                  style={[
                    styles.avatarUsuario,
                    { backgroundColor: solicitud.colorAvatar },
                  ]}
                >
                  <Text style={styles.inicialesAvatar}>{solicitud.iniciales}</Text>
                </View>

                <View style={styles.columnaInfoIntercambio}>
                  <View style={styles.filaNombreEstado}>
                    <Text style={styles.nombreIntercambio}>
                      {solicitud.proveedor}
                    </Text>
                    <View
                      style={
                        solicitud.tipoEstado === 'confirmado'
                          ? styles.insigniaEstadoConfirmado
                          : styles.insigniaEstadoPendiente
                      }
                    >
                      <Text
                        style={
                          solicitud.tipoEstado === 'confirmado'
                            ? styles.textoEstadoConfirmado
                            : styles.textoEstadoPendiente
                        }
                      >
                        {solicitud.estado}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.horarioIntercambio}>
                    {solicitud.horario} • {solicitud.calificacion}
                  </Text>
                </View>
              </View>

              <View style={styles.cajaDetalleServicio}>
                <View style={styles.columnaServicio}>
                  <Text style={styles.etiquetaRolSolicitante}>
                    SERVICIO SOLICITADO
                  </Text>
                  <Text style={styles.tituloServicio}>
                    {solicitud.servicio}
                  </Text>
                </View>
                <View style={styles.insigniaCustodia}>
                  <Text style={styles.textoCustodia}>
                    {solicitud.horasEnCustodia}
                  </Text>
                </View>
              </View>

              <View style={styles.filaBotonesGestion}>
                <TouchableOpacity
                  style={styles.botonCancelar}
                  activeOpacity={0.8}
                >
                  <Text style={styles.textoBotonCancelar}>Cancelar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.botonSecundario}
                  activeOpacity={0.8}
                >
                  <Text style={styles.textoBotonSecundario}>Ver</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.seccionBloque}>
          <View style={styles.filaTituloConContador}>
            <View>
              <Text style={styles.tituloSeccion}>Servicios que Yo Presto</Text>
              <Text style={styles.subtituloSeccion}>
                Aportan horas positivas a tu saldo al finalizar
              </Text>
            </View>
            <View style={styles.insigniaContadorPrestados}>
              <Text style={styles.textoContadorPrestados}>2 Activos</Text>
            </View>
          </View>

          {SERVICIOS_PRESTADOS.map((servicio) => (
            <View key={servicio.id} style={styles.tarjetaIntercambio}>
              <View style={styles.cabeceraIntercambio}>
                <View
                  style={[
                    styles.avatarUsuario,
                    { backgroundColor: servicio.colorAvatar },
                  ]}
                >
                  <Text style={styles.inicialesAvatar}>{servicio.iniciales}</Text>
                </View>

                <View style={styles.columnaInfoIntercambio}>
                  <View style={styles.filaNombreEstado}>
                    <Text style={styles.nombreIntercambio}>
                      {servicio.solicitante}
                    </Text>
                    <View
                      style={
                        servicio.tipoEstado === 'activo'
                          ? styles.insigniaEstadoActivo
                          : styles.insigniaEstadoConfirmado
                      }
                    >
                      <Text
                        style={
                          servicio.tipoEstado === 'activo'
                            ? styles.textoEstadoActivo
                            : styles.textoEstadoConfirmado
                        }
                      >
                        {servicio.estado}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.horarioIntercambio}>
                    {servicio.horario} • {servicio.calificacion}
                  </Text>
                </View>
              </View>

              <View style={styles.cajaDetalleServicio}>
                <View style={styles.columnaServicio}>
                  <Text style={styles.etiquetaRolProveedor}>
                    SERVICIO OFRECIDO
                  </Text>
                  <Text style={styles.tituloServicio}>
                    {servicio.servicio}
                  </Text>
                </View>
                <View style={styles.insigniaHorasGanadas}>
                  <Text style={styles.textoHorasGanadas}>
                    {servicio.horasAGanar}
                  </Text>
                </View>
              </View>

              <View style={styles.filaBotonesGestion}>
                <TouchableOpacity
                  style={styles.botonSecundario}
                  activeOpacity={0.8}
                >
                  <Text style={styles.textoBotonSecundario}>Ver</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.botonPrimario}
                  activeOpacity={0.8}
                >
                  <Text style={styles.textoBotonPrimario}>Terminar</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 28,
  },

  contenedorCabecera: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    backgroundColor: '#FFFFFF',
  },
  filaSuperior: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  botonRetroceso: {
    marginRight: 10,
    paddingVertical: 2,
    paddingHorizontal: 4,
  },
  flechaRetroceso: {
    fontSize: 30,
    fontWeight: '300',
    color: '#0F172A',
    lineHeight: 30,
  },
  columnaTitulo: {
    justifyContent: 'center',
  },
  tituloPrincipal: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.3,
  },
  subtituloPrincipal: {
    fontSize: 12,
    color: '#0FAD76',
    fontWeight: '700',
    marginTop: 1,
  },
  insigniaVerificada: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  textoInsignia: {
    color: '#065F46',
    fontSize: 11.5,
    fontWeight: '800',
  },
  tarjetaBilletera: {
    backgroundColor: '#0FAD76',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#0FAD76',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  etiquetaBilletera: {
    fontSize: 11,
    fontWeight: '800',
    color: '#D1FAE5',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  filaSaldoPrincipal: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 18,
  },
  montoHoras: {
    fontSize: 36,
    fontWeight: '900',
    color: '#FFFFFF',
    marginRight: 8,
    letterSpacing: -1,
  },
  unidadHoras: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ECFDF5',
  },
  filaSubmetricas: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#0A8F61',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  columnaMetrica: {
    flex: 1,
    alignItems: 'center',
  },
  etiquetaSubmetrica: {
    fontSize: 11,
    color: '#D1FAE5',
    fontWeight: '600',
    marginBottom: 2,
  },
  valorSubmetrica: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '800',
  },
  separadorMetricas: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  tituloSeccion: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtituloSeccion: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  contenedorPestanas: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    padding: 3,
    marginBottom: 18,
  },
  botonPestana: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 9,
  },
  botonPestanaActiva: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 1,
  },
  textoPestana: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#64748B',
  },
  textoPestanaActiva: {
    color: '#0F172A',
    fontWeight: '800',
  },
  seccionBloque: {
    marginBottom: 20,
  },
  filaTituloConContador: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  insigniaContadorSolicitados: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  textoContadorSolicitados: {
    fontSize: 11,
    fontWeight: '800',
    color: '#B45309',
  },
  insigniaContadorPrestados: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  textoContadorPrestados: {
    fontSize: 11,
    fontWeight: '800',
    color: '#0FAD76',
  },
  tarjetaIntercambio: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
    marginBottom: 14,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  cabeceraIntercambio: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarUsuario: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  inicialesAvatar: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  columnaInfoIntercambio: {
    flex: 1,
  },
  filaNombreEstado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  nombreIntercambio: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  insigniaEstadoActivo: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  textoEstadoActivo: {
    color: '#15803D',
    fontSize: 11,
    fontWeight: '700',
  },
  insigniaEstadoConfirmado: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  textoEstadoConfirmado: {
    color: '#1D4ED8',
    fontSize: 11,
    fontWeight: '700',
  },
  insigniaEstadoPendiente: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  textoEstadoPendiente: {
    color: '#B45309',
    fontSize: 11,
    fontWeight: '700',
  },
  horarioIntercambio: {
    fontSize: 12,
    color: '#64748B',
  },
  cajaDetalleServicio: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  columnaServicio: {
    flex: 1,
    marginRight: 8,
  },
  etiquetaRolSolicitante: {
    fontSize: 9.5,
    fontWeight: '800',
    color: '#B45309',
    letterSpacing: 0.4,
    marginBottom: 2,
  },
  etiquetaRolProveedor: {
    fontSize: 9.5,
    fontWeight: '800',
    color: '#0FAD76',
    letterSpacing: 0.4,
    marginBottom: 2,
  },
  tituloServicio: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
  },
  insigniaCustodia: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  textoCustodia: {
    color: '#92400E',
    fontWeight: '800',
    fontSize: 11.5,
  },
  insigniaHorasGanadas: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  textoHorasGanadas: {
    color: '#065F46',
    fontWeight: '800',
    fontSize: 11.5,
  },
  filaBotonesGestion: {
    flexDirection: 'row',
    gap: 10,
  },
  botonCancelar: {
    flex: 1,
    backgroundColor: '#FEE2E2',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoBotonCancelar: {
    color: '#DC2626',
    fontSize: 12,
    fontWeight: '700',
  },
  botonSecundario: {
    flex: 1.5,
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoBotonSecundario: {
    color: '#334155',
    fontSize: 12,
    fontWeight: '700',
  },
  botonPrimario: {
    flex: 1.5,
    backgroundColor: '#0FAD76',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0FAD76',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  textoBotonPrimario: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '800',
  },
});