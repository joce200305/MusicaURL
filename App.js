import { StatusBar } from 'expo-status-bar';
import { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, TextInput, Modal, TouchableHighlight, Alert } from 'react-native';
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Audio, Video, ResizeMode } from 'expo-av';
import Slider from '@react-native-community/slider';

import Img1 from "./assets/bat.jpg";
import Img2 from "./assets/capitan.jpg";
import Img3 from "./assets/iron.jpg"; 
import Img4 from "./assets/super.jpg"; 
import Img5 from "./assets/thor.jpg";

import Audio1 from "./assets/music/bat.mp3";
import Audio2 from "./assets/music/capi.mp3";
import Audio3 from "./assets/music/iron.mp3";
import Audio4 from "./assets/music/sp.mp3";
import Audio5 from "./assets/music/thor.mp3";

import Vid1 from "./assets/video/batman.mp4";
import Vid2 from "./assets/video/capitan.mp4";
import Vid3 from "./assets/video/iron.mp4";
import Vid4 from "./assets/video/super.mp4";
import Vid5 from "./assets/video/thor.mp4";

const urlValida = (string) => {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
};

const colorValido = (color) => {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
};

const yearValido = (year) => {
  if (!year) return true;
  const yearNum = parseInt(year);
  return !isNaN(yearNum) && yearNum >= 1900 && yearNum <= new Date().getFullYear() + 1;
};

const textoValido = (text) => {
  return /^[a-zA-Z0-9\sáéíóúÁÉÍÓÚñÑüÜ.,!?¡¿()\-&]+$/.test(text);
};

const TextoVal = (text) => {
  return text && text.trim().length > 0;
};

const App = () => {
  const [indiceImagen, setIndiceImagen] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [posicionActual, setPosicionActual] = useState(0);
  const [duracionTotal, setDuracionTotal] = useState(0);
  const [estaArrastrando, setEstaArrastrando] = useState(false);
  const [modoAleatorio, setModoAleatorio] = useState(false);
  const [modoRepeticion, setModoRepeticion] = useState(false);
  const [mostrarVideo, setMostrarVideo] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const sonidoRef = useRef(null);
  const videoRef = useRef(null);
  
  const [url, setUrl] = useState("");
  const [urlImagen, setUrlImagen] = useState("");
  const [titulo, setTitulo] = useState("");
  const [artista, setArtista] = useState("");
  const [cancion, setCancion] = useState("");
  const [año, setAño] = useState("");
  const [colorFondo, setColorFondo] = useState("#bb4b4b");
  const [colorTexto, setColorTexto] = useState("#070707");

  const [errores, setErrores] = useState({
    url: "",
    urlImagen: "",
    titulo: "",
    artista: "",
    cancion: "",
    año: "",
    colorFondo: "",
    colorTexto: ""
  });

  const [canciones, setCanciones] = useState([
    {
      imagen: Img1,
      titulo: "Batman",
      fondo: "#bb4b4b", 
      colorTexto: "#070707",
      audio: Audio1,
      cancion: "The Batman Theme",
      artista: "Danny Elfman",
      año: 1966,
      video: Vid1
    },
    {
      imagen: Img2,
      titulo: "Capitán América",
      fondo: "#117cb9", 
      colorTexto: "#1a365d",
      audio: Audio2,
      cancion: "Capitán América: el primer vengador",
      artista: "Alan Silvestri",
      año: 2011,
      video: Vid2
    },
    {
      imagen: Img3,
      titulo: "Iron Man",
      fondo: "#c74747", 
      colorTexto: "#000000",
      audio: Audio3,
      cancion: "Shoot to Thrill",
      artista: "AC/DC",
      año: 1980,
      video: Vid3
    },
    {
      imagen: Img4,
      titulo: "Superman",
      fondo: "#7aacce", 
      colorTexto: "#000000",
      audio: Audio4,
      cancion: "Save me",
      artista: "Remy Zero",
      año: 2010,
      video: Vid4
    },
    {
      imagen: Img5,
      titulo: "Thor",
      fondo: "#515152", 
      colorTexto: "#000000",
      audio: Audio5,
      cancion: "Immigrant Song",
      artista: "Led Zeppelin",
      año: 1970,
      video: Vid5
    }
  ]);

  const validarCampos = () => {
    const nuevosErrores = {
      url: "",
      urlImagen: "",
      titulo: "",
      artista: "",
      cancion: "",
      año: "",
      colorFondo: "",
      colorTexto: ""
    };

    let esValido = true;

    if (!TextoVal(url)) {
      nuevosErrores.url = "La URL del audio es obligatoria";
      esValido = false;
    } else if (!urlValida(url)) {
      nuevosErrores.url = "La URL del audio no es válida";
      esValido = false;
    }

    if (urlImagen && !urlValida(urlImagen)) {
      nuevosErrores.urlImagen = "La URL de la imagen no es válida";
      esValido = false;
    }

    if (!TextoVal(titulo)) {
      nuevosErrores.titulo = "El título es obligatorio";
      esValido = false;
    } else if (!textoValido(titulo)) {
      nuevosErrores.titulo = "El título contiene caracteres no válidos";
      esValido = false;
    }

    if (!TextoVal(artista)) {
      nuevosErrores.artista = "El artista es obligatorio";
      esValido = false;
    } else if (!textoValido(artista)) {
      nuevosErrores.artista = "El artista contiene caracteres no válidos";
      esValido = false;
    }

    if (!TextoVal(cancion)) {
      nuevosErrores.cancion = "El nombre de la canción es obligatorio";
      esValido = false;
    } else if (!textoValido(cancion)) {
      nuevosErrores.cancion = "El nombre de la canción contiene caracteres no válidos";
      esValido = false;
    }

    if (año && !yearValido(año)) {
      nuevosErrores.año = "El año debe estar entre 1900 y " + (new Date().getFullYear() + 1);
      esValido = false;
    }

    if (!colorValido(colorFondo)) {
      nuevosErrores.colorFondo = "El color de fondo debe ser un código hexadecimal válido";
      esValido = false;
    }

    if (!colorValido(colorTexto)) {
      nuevosErrores.colorTexto = "El color de texto debe ser un código hexadecimal válido";
      esValido = false;
    }

    setErrores(nuevosErrores);
    return esValido;
  };

  const limpiarErrores = () => {
    setErrores({
      url: "",
      urlImagen: "",
      titulo: "",
      artista: "",
      cancion: "",
      año: "",
      colorFondo: "",
      colorTexto: ""
    });
  };

  const añadirCancion = () => {
    if (!validarCampos()) {
      Alert.alert("Error de validación", "Por favor, corrige los errores en el formulario");
      return;
    }

    const nuevaCancion = {
      imagen: urlImagen ? { uri: urlImagen } : Img2,
      titulo: titulo.trim(),
      fondo: colorFondo,
      colorTexto: colorTexto,
      audio: { uri: url },
      cancion: cancion.trim(),
      artista: artista.trim(),
      año: año || "2023",
      video: null
    };

    setCanciones([...canciones, nuevaCancion]);
    
    setUrl("");
    setUrlImagen("");
    setTitulo("");
    setArtista("");
    setCancion("");
    setAño("");
    setColorFondo("#bb4b4b");
    setColorTexto("#070707");
    limpiarErrores();
    
    setModalVisible(false);
    
    Alert.alert("Éxito", "Canción añadida correctamente");
  };

  const eliminarUltimaCancion = () => {
    if (canciones.length > 5) {
      const nuevasCanciones = canciones.slice(0, -1);
      setCanciones(nuevasCanciones);
      
      if (indiceImagen >= nuevasCanciones.length) {
        setIndiceImagen(nuevasCanciones.length - 1);
      }
      
      Alert.alert("Éxito", "Última canción eliminada");
    } else {
      Alert.alert("Información", "No se pueden eliminar las canciones originales");
    }
  };

  const obtenerSiguienteIndice = () => {
    if (modoAleatorio) {
      return Math.floor(Math.random() * canciones.length);
    }
    return indiceImagen === canciones.length - 1 ? 0 : indiceImagen + 1;
  };

  const obtenerAnteriorIndice = () => {
    if (modoAleatorio) {
      return Math.floor(Math.random() * canciones.length);
    }
    return indiceImagen === 0 ? canciones.length - 1 : indiceImagen - 1;
  };

  const actualizarPosicion = async (status) => {
    if (status.isLoaded && !estaArrastrando) {
      setPosicionActual(status.positionMillis);
      setDuracionTotal(status.durationMillis || 0);
      
      if (status.didJustFinish && !estaArrastrando) {
        if (modoRepeticion && !modoAleatorio) {
          await sonidoRef.current.setPositionAsync(0);
          await sonidoRef.current.playAsync();
        } else {
          reproducirSiguiente();
        }
      }
    }
  };

  const reproducirSiguiente = async () => {
    const nuevoIndice = obtenerSiguienteIndice();
    
    if (sonidoRef.current) {
      await sonidoRef.current.unloadAsync();
    }
    
    if (videoRef.current) {
      await videoRef.current.unloadAsync();
    }
    
    setIndiceImagen(nuevoIndice);
    setPausado(false);
    setMostrarVideo(false);
  };

  const reproducirAnterior = async () => {
    const nuevoIndice = obtenerAnteriorIndice();
    
    if (sonidoRef.current) {
      await sonidoRef.current.unloadAsync();
    }
    
    if (videoRef.current) {
      await videoRef.current.unloadAsync();
    }
    
    setIndiceImagen(nuevoIndice);
    setPausado(false);
    setMostrarVideo(false);
  };

  const reproducirAudio = async (audioSource) => {
    try {
      setPosicionActual(0);
      setDuracionTotal(0);
      setEstaArrastrando(false);
      setPausado(false);

      if (sonidoRef.current) {
        await sonidoRef.current.unloadAsync();
      }

      const { sound } = await Audio.Sound.createAsync(
        audioSource,
        { shouldPlay: true }
      );
      
      sonidoRef.current = sound;
      
      await sound.setIsLoopingAsync(false);
      sound.setOnPlaybackStatusUpdate(actualizarPosicion);
      
    } catch (error) {
      console.log('Error al reproducir audio:', error);
    }
  };

  const controlarAudio = async () => {
    if (sonidoRef.current) {
      const status = await sonidoRef.current.getStatusAsync();
      if (status.isLoaded) {
        if (status.isPlaying) {
          await sonidoRef.current.pauseAsync();
          setPausado(true);
          if (videoRef.current && mostrarVideo) {
            await videoRef.current.pauseAsync();
          }
        } else {
          await sonidoRef.current.playAsync();
          setPausado(false);
          if (videoRef.current && mostrarVideo) {
            await videoRef.current.playAsync();
          }
        }
      }
    }
  };

  const cambiarPosicion = async (valor) => {
    if (sonidoRef.current && duracionTotal > 0) {
      try {
        const nuevaPosicion = valor * duracionTotal;
        await sonidoRef.current.setPositionAsync(nuevaPosicion);
        setPosicionActual(nuevaPosicion);
        
        if (pausado) {
          await sonidoRef.current.playAsync();
          setPausado(false);
        }
      } catch (error) {
        console.log('Error al cambiar posición:', error);
      }
    }
  };

  const toggleVideo = async () => {
    if (mostrarVideo) {
      setMostrarVideo(false);
      if (videoRef.current) {
        await videoRef.current.stopAsync();
      }
    } else {
      setMostrarVideo(true);
    }
  };

  const manejarInicioArrastre = () => {
    setEstaArrastrando(true);
  };

  const manejarFinArrastre = (valor) => {
    setEstaArrastrando(false);
    cambiarPosicion(valor);
  };

  const formatearTiempo = (milisegundos) => {
    if (!milisegundos) return "0:00";
    
    const segundos = Math.floor(milisegundos / 1000);
    const minutos = Math.floor(segundos / 60);
    const segs = segundos % 60;
    return `${minutos}:${segs < 10 ? '0' : ''}${segs}`;
  };

  const esFondoClaro = (colorFondo) => {
    return colorFondo === "#e8f4f8" || colorFondo === "#fff5f5" || 
           colorFondo === "#f0f9ff" || colorFondo === "#faf5ff";
  };

  useEffect(() => {
    return () => {
      if (sonidoRef.current) {
        sonidoRef.current.unloadAsync();
      }
      if (videoRef.current) {
        videoRef.current.unloadAsync();
      }
    };
  }, []);

  useEffect(() => {
    reproducirAudio(canciones[indiceImagen].audio);
  }, [indiceImagen, canciones]);

  useEffect(() => {
    if (sonidoRef.current) {
      sonidoRef.current.setOnPlaybackStatusUpdate(actualizarPosicion);
    }
  }, [modoRepeticion, modoAleatorio]);

  const toggleAleatorio = () => {
    setModoAleatorio(!modoAleatorio);
  }

  const toggleRepeticion = () => {
    setModoRepeticion(!modoRepeticion);
  }

  const imagenActual = canciones[indiceImagen];
  const fondoClaro = esFondoClaro(imagenActual.fondo);
  
  const valorSlider = duracionTotal > 0 ? posicionActual / duracionTotal : 0;

  return (
    <View style={[styles.container, { backgroundColor: imagenActual.fondo }]}>
      <StatusBar style={fondoClaro ? 'dark' : 'light'} />

      <TouchableOpacity 
        style={styles.botonAñadir}
        onPress={() => {
          limpiarErrores();
          setModalVisible(true);
        }}
      >
        <Text style={styles.textoBotonAñadir}>+ Añadir Canción</Text>
      </TouchableOpacity>

      {canciones.length > 5 && (
        <TouchableOpacity 
          style={styles.botonEliminar}
          onPress={eliminarUltimaCancion}
        >
          <Text style={styles.textoBotonEliminar}>- Eliminar Última</Text>
        </TouchableOpacity>
      )}

      <View style={[
        styles.carruselContainer, 
        { 
          borderColor: fondoClaro ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.2)',
          backgroundColor: fondoClaro ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.2)'
        }
      ]}>
        
        <Text style={[styles.nombreHeroe, { color: imagenActual.colorTexto }]}>
          {imagenActual.titulo}
        </Text>
        
        <TouchableOpacity 
          style={styles.albumContainer}
          onPress={toggleVideo}
        >
          {mostrarVideo && imagenActual.video ? (
            <Video
              ref={videoRef}
              style={styles.video}
              source={imagenActual.video}
              useNativeControls={false}
              resizeMode={ResizeMode.CONTAIN}
              isLooping={false}
              shouldPlay={!pausado}
              isMuted={true}
            />
          ) : (
            <Image
              source={imagenActual.imagen}
              style={styles.imagenCarrusel}
            />
          )}
        </TouchableOpacity>
        
        <View style={styles.infoCancion}>
          <Text style={[styles.tituloCancion, { color: imagenActual.colorTexto }]}>
            {imagenActual.cancion}
          </Text>
          <Text style={[styles.artistaCancion, { color: imagenActual.colorTexto }]}>
            {imagenActual.artista} • {imagenActual.año}
          </Text>
          {imagenActual.video && (
            <Text style={[styles.indicadorVideo, { color: imagenActual.colorTexto }]}>
              {mostrarVideo ? "🎥 Reproduciendo video" : "🖼️ Toca para ver video"}
            </Text>
          )}
        </View>

        <View style={styles.barraProgresoContainer}>
          <Text style={[styles.tiempoTexto, { color: imagenActual.colorTexto }]}>
            {formatearTiempo(posicionActual)}
          </Text>
          
          <Slider
            style={styles.slider}
            value={valorSlider}
            onValueChange={(valor) => setPosicionActual(valor * duracionTotal)}
            onSlidingStart={manejarInicioArrastre}
            onSlidingComplete={manejarFinArrastre}
            minimumValue={0}
            maximumValue={1}
            minimumTrackTintColor="#ffffff"
            maximumTrackTintColor={fondoClaro ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.3)'}
            thumbTintColor="#ffffff"
          />
          
          <Text style={[styles.tiempoTexto, { color: imagenActual.colorTexto }]}>
            {formatearTiempo(duracionTotal)}
          </Text>
        </View>
        
        <View style={styles.botonesCarrusel}>
          <TouchableOpacity 
            style={styles.botonIcono} 
            onPress={toggleAleatorio}
          >
            <MaterialIcons 
              name="shuffle" 
              size={22} 
              color={modoAleatorio ? "#FFD700" : imagenActual.colorTexto} 
            />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.botonIcono} 
            onPress={reproducirAnterior}
          >
            <MaterialIcons 
              name="skip-previous" 
              size={28} 
              color={imagenActual.colorTexto} 
            />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.botonIconoPrincipal} 
            onPress={controlarAudio}
          >
            {pausado ? (
              <Ionicons 
                name="play" 
                size={30} 
                color={imagenActual.colorTexto} 
              />
            ) : (
              <Ionicons 
                name="pause" 
                size={30} 
                color={imagenActual.colorTexto} 
              />
            )}
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.botonIcono} 
            onPress={reproducirSiguiente}
          >
            <MaterialIcons 
              name="skip-next" 
              size={28} 
              color={imagenActual.colorTexto} 
            />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.botonIcono} 
            onPress={toggleRepeticion}
          >
            <MaterialIcons 
              name="repeat" 
              size={22} 
              color={modoRepeticion ? "#FFD700" : imagenActual.colorTexto} 
            />
          </TouchableOpacity>
        </View>
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          limpiarErrores();
          setModalVisible(false);
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitulo}>Añadir Nueva Canción</Text>
            
            <TextInput
              style={[styles.input, errores.url ? styles.inputError : null]}
              placeholder="URL del audio (ej: https://ejemplo.com/audio.mp3) *"
              value={url}
              onChangeText={setUrl}
            />
            {errores.url ? <Text style={styles.textoError}>{errores.url}</Text> : null}
            <Text style={styles.urlPreview}>URL Audio: {url}</Text>

            <TextInput
              style={[styles.input, errores.urlImagen ? styles.inputError : null]}
              placeholder="URL de la imagen (ej: https://ejemplo.com/imagen.jpg)"
              value={urlImagen}
              onChangeText={setUrlImagen}
            />
            {errores.urlImagen ? <Text style={styles.textoError}>{errores.urlImagen}</Text> : null}
            <Text style={styles.urlPreview}>URL Imagen: {urlImagen}</Text>

            {urlImagen && urlValida(urlImagen) ? (
              <Image 
                source={{ uri: urlImagen }} 
                style={styles.previsualizacionImagen} 
              />
            ) : null}

            <TextInput
              style={[styles.input, errores.titulo ? styles.inputError : null]}
              placeholder="Título del héroe/personaje *"
              value={titulo}
              onChangeText={setTitulo}
            />
            {errores.titulo ? <Text style={styles.textoError}>{errores.titulo}</Text> : null}

            <TextInput
              style={[styles.input, errores.cancion ? styles.inputError : null]}
              placeholder="Nombre de la canción *"
              value={cancion}
              onChangeText={setCancion}
            />
            {errores.cancion ? <Text style={styles.textoError}>{errores.cancion}</Text> : null}

            <TextInput
              style={[styles.input, errores.artista ? styles.inputError : null]}
              placeholder="Artista *"
              value={artista}
              onChangeText={setArtista}
            />
            {errores.artista ? <Text style={styles.textoError}>{errores.artista}</Text> : null}

            <TextInput
              style={[styles.input, errores.año ? styles.inputError : null]}
              placeholder="Año (ej: 2023)"
              value={año}
              onChangeText={setAño}
              keyboardType="numeric"
            />
            {errores.año ? <Text style={styles.textoError}>{errores.año}</Text> : null}

            <TextInput
              style={[styles.input, errores.colorFondo ? styles.inputError : null]}
              placeholder="Color de fondo (ej: #bb4b4b) *"
              value={colorFondo}
              onChangeText={setColorFondo}
            />
            {errores.colorFondo ? <Text style={styles.textoError}>{errores.colorFondo}</Text> : null}

            <TextInput
              style={[styles.input, errores.colorTexto ? styles.inputError : null]}
              placeholder="Color de texto (ej: #070707) *"
              value={colorTexto}
              onChangeText={setColorTexto}
            />
            {errores.colorTexto ? <Text style={styles.textoError}>{errores.colorTexto}</Text> : null}

            <Text style={styles.textoObligatorio}>* Campos obligatorios</Text>

            <View style={styles.botonesModal}>
              <TouchableHighlight
                style={[styles.botonModal, styles.botonCancelar]}
                onPress={() => {
                  limpiarErrores();
                  setModalVisible(false);
                }}
              >
                <Text style={styles.textoBotonCancelar}>Cancelar</Text>
              </TouchableHighlight>

              <TouchableHighlight
                style={[styles.botonModal, styles.botonAñadirForm]}
                onPress={añadirCancion}
              >
                <Text style={styles.textoBotonAñadirForm}>Añadir Canción</Text>
              </TouchableHighlight>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  botonAñadir: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: '#ffffff',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 1,
  },
  botonEliminar: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: '#ff4444',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 1,
  },
  textoBotonAñadir: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 14,
  },
  textoBotonEliminar: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  carruselContainer: {
    alignItems: 'center',
    padding: 20,
    borderWidth: 1,
    borderRadius: 20,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  nombreHeroe: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  albumContainer: {
    width: 240,
    height: 240,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#ffffff",
    marginBottom: 15,
  },
  video: {
    width: '100%',
    height: '100%',
  },
  imagenCarrusel: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  infoCancion: {
    alignItems: 'center',
    marginBottom: 15,
    paddingHorizontal: 10,
  },
  tituloCancion: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  artistaCancion: {
    fontSize: 13,
    textAlign: 'center',
    opacity: 0.8,
  },
  indicadorVideo: {
    fontSize: 11,
    textAlign: 'center',
    marginTop: 6,
    opacity: 0.7,
    fontStyle: 'italic',
  },
  barraProgresoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
    paddingHorizontal: 5,
  },
  tiempoTexto: {
    fontSize: 11,
    fontWeight: '600',
    minWidth: 35,
    textAlign: 'center',
    opacity: 0.8,
  },
  slider: {
    flex: 1,
    height: 35,
    marginHorizontal: 8,
  },
  botonesCarrusel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  botonIcono: {
    padding: 12,
    borderRadius: 50,
  },
  botonIconoPrincipal: {
    padding: 15,
    borderRadius: 50,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#333',
  },
  input: {
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 5,
    paddingHorizontal: 10,
    backgroundColor: '#f9f9f9',
  },
  inputError: {
    borderColor: '#ff4444',
    borderWidth: 2,
  },
  textoError: {
    color: '#ff4444',
    fontSize: 12,
    marginBottom: 10,
    marginLeft: 5,
  },
  urlPreview: {
    fontSize: 12,
    color: '#666',
    marginBottom: 15,
    fontStyle: 'italic',
  },
  previsualizacionImagen: {
    width: 100,
    height: 100,
    borderRadius: 10,
    alignSelf: 'center',
    marginBottom: 12,
  },
  textoObligatorio: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    marginBottom: 10,
    textAlign: 'center',
  },
  botonesModal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  botonModal: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 5,
  },
  botonCancelar: {
    backgroundColor: '#e0e0e0',
  },
  botonAñadirForm: {
    backgroundColor: '#4CAF50',
  },
  textoBotonCancelar: {
    color: '#333',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  textoBotonAñadirForm: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

export default App;