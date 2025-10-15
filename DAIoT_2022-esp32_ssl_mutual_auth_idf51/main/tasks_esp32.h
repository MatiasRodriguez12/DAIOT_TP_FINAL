#ifndef TASKS_ESP32
#define TASKS_ESP32

#ifdef __cplusplus
extern "C" {
#endif

// Define the GPIO pin and sensor type
#define SENSOR_TYPE DHT_TYPE_DHT11
#define SENSOR_GPIO 4 // Make sure this is the GPIO pin you are using
#define DEVICE_ID "MATIAS_RODRIGUEZ"

void mqtt_publish_task(void *pvParameters);

#ifdef __cplusplus
}
#endif

#endif