#include <stdio.h>                 
#include "esp_log.h"
#include "tasks_esp32.h"

#include "mqtt_client.h"        
#include "freertos/FreeRTOS.h"  
#include "freertos/task.h"       
#include "dht.h"

void mqtt_publish_task(void *pvParameters)
{
    static bool flag_lectura_sensor=false;

    esp_mqtt_client_handle_t client = (esp_mqtt_client_handle_t) pvParameters;
    char mensaje[128];

    while (1) {
        float temperature = 0.0;
        float humidity = 0.0;

        if (dht_read_float_data(SENSOR_TYPE, SENSOR_GPIO, &humidity, &temperature) == ESP_OK)
        {
            ESP_LOGI("DHT11_SENSOR", "Humidity: %.2f%%, Temperature: %.2f°C", humidity, temperature);
            flag_lectura_sensor=true;
        }
        else
        {
            ESP_LOGE("DHT11_SENSOR", "Failed to read data from sensor");
        }

        if (flag_lectura_sensor==true){
            sprintf(mensaje,
                "{"
                "\"dispositivo_id\": \"%s\", "
                "\"temperatura\": %.2f, "
                "\"humedad\": %.2f"
                "}",
                DEVICE_ID, temperature, humidity);

            esp_mqtt_client_publish(client, "/tp/matias_rodriguez", mensaje, 0, 0, 0);
            ESP_LOGI("MQTT_PUB", "Publicado: %s", mensaje);
            flag_lectura_sensor=false;
        }

        vTaskDelay(pdMS_TO_TICKS(30000)); 
    }
}