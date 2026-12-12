const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'API RESTful - Catálogo Tecnológico',
    version: '1.0.0',
    description: 'Documentación de la API para la gestión CRUD de Celulares, Notebooks y Tablets con Node.js, Express y MongoDB Atlas.'
  },
  servers: [
    {
      url: 'http://localhost:3232',
      description: 'Servidor Local de Desarrollo'
    }
  ],
  tags: [
    { name: 'Celulares', description: 'Operaciones CRUD sobre el catálogo de celulares' },
    { name: 'Notebooks', description: 'Operaciones CRUD sobre el catálogo de notebooks' },
    { name: 'Tablets', description: 'Operaciones CRUD sobre el catálogo de tablets' }
  ],
  components: {
    schemas: {
      Celular: {
        type: 'object',
        required: ['id_celular', 'marca', 'modelo', 'almacenamiento', 'precio'],
        properties: {
          id_celular: { type: 'integer', example: 1 },
          marca: { type: 'string', example: 'Samsung' },
          modelo: { type: 'string', example: 'Galaxy S24' },
          almacenamiento: { type: 'string', example: '256GB' },
          precio: { type: 'number', example: 950000 }
        }
      },
      Notebook: {
        type: 'object',
        required: ['id_notebook', 'marca', 'modelo', 'procesador', 'ram', 'almacenamiento', 'precio'],
        properties: {
          id_notebook: { type: 'integer', example: 1 },
          marca: { type: 'string', example: 'Lenovo' },
          modelo: { type: 'string', example: 'IdeaPad Slim 3' },
          procesador: { type: 'string', example: 'AMD Ryzen 5 7520U' },
          ram: { type: 'string', example: '16GB' },
          almacenamiento: { type: 'string', example: '512GB SSD' },
          precio: { type: 'number', example: 1150000 }
        }
      },
      Tablet: {
        type: 'object',
        required: ['id_tablet', 'marca', 'modelo', 'pulgadas', 'almacenamiento', 'precio'],
        properties: {
          id_tablet: { type: 'integer', example: 1 },
          marca: { type: 'string', example: 'Samsung' },
          modelo: { type: 'string', example: 'Galaxy Tab S9 FE' },
          pulgadas: { type: 'string', example: '10.9"' },
          almacenamiento: { type: 'string', example: '128GB' },
          precio: { type: 'number', example: 780000 }
        }
      }
    }
  },
  paths: {
    // ==================== CELULARES ====================
    '/api/celulares': {
      get: {
        tags: ['Celulares'],
        summary: 'Obtener todos los celulares',
        responses: {
          200: { description: 'Lista de celulares obtenida con éxito' },
          500: { description: 'Error interno del servidor' }
        }
      },
      post: {
        tags: ['Celulares'],
        summary: 'Registrar un nuevo celular',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Celular' }
            }
          }
        },
        responses: {
          201: { description: 'Celular creado exitosamente' },
          400: { description: 'Datos inválidos o id_celular duplicado' }
        }
      }
    },
    '/api/celulares/{id}': {
      get: {
        tags: ['Celulares'],
        summary: 'Obtener un celular por su id_celular',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' }, description: 'ID numérico del celular (id_celular)' }
        ],
        responses: {
          200: { description: 'Celular encontrado' },
          404: { description: 'Celular no encontrado' }
        }
      },
      put: {
        tags: ['Celulares'],
        summary: 'Actualizar un celular por su id_celular',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' }, description: 'ID numérico del celular' }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Celular' }
            }
          }
        },
        responses: {
          200: { description: 'Celular actualizado' },
          404: { description: 'Celular no encontrado' }
        }
      },
      delete: {
        tags: ['Celulares'],
        summary: 'Eliminar un celular por su id_celular',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' }, description: 'ID numérico del celular' }
        ],
        responses: {
          200: { description: 'Celular eliminado' },
          404: { description: 'Celular no encontrado' }
        }
      }
    },

    // ==================== NOTEBOOKS ====================
    '/api/notebooks': {
      get: {
        tags: ['Notebooks'],
        summary: 'Obtener todas las notebooks',
        responses: {
          200: { description: 'Lista de notebooks obtenida con éxito' },
          500: { description: 'Error interno del servidor' }
        }
      },
      post: {
        tags: ['Notebooks'],
        summary: 'Registrar una nueva notebook',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Notebook' }
            }
          }
        },
        responses: {
          201: { description: 'Notebook creada exitosamente' },
          400: { description: 'Datos inválidos o id_notebook duplicado' }
        }
      }
    },
    '/api/notebooks/{id}': {
      get: {
        tags: ['Notebooks'],
        summary: 'Obtener una notebook por su id_notebook',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' }, description: 'ID numérico de la notebook (id_notebook)' }
        ],
        responses: {
          200: { description: 'Notebook encontrada' },
          404: { description: 'Notebook no encontrada' }
        }
      },
      put: {
        tags: ['Notebooks'],
        summary: 'Actualizar una notebook por su id_notebook',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' }, description: 'ID numérico de la notebook' }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Notebook' }
            }
          }
        },
        responses: {
          200: { description: 'Notebook actualizada' },
          404: { description: 'Notebook no encontrada' }
        }
      },
      delete: {
        tags: ['Notebooks'],
        summary: 'Eliminar una notebook por su id_notebook',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' }, description: 'ID numérico de la notebook' }
        ],
        responses: {
          200: { description: 'Notebook eliminada' },
          404: { description: 'Notebook no encontrada' }
        }
      }
    },

    // ==================== TABLETS ====================
    '/api/tablets': {
      get: {
        tags: ['Tablets'],
        summary: 'Obtener todas las tablets',
        responses: {
          200: { description: 'Lista de tablets obtenida con éxito' },
          500: { description: 'Error interno del servidor' }
        }
      },
      post: {
        tags: ['Tablets'],
        summary: 'Registrar una nueva tablet',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Tablet' }
            }
          }
        },
        responses: {
          201: { description: 'Tablet creada exitosamente' },
          400: { description: 'Datos inválidos o id_tablet duplicado' }
        }
      }
    },
    '/api/tablets/{id}': {
      get: {
        tags: ['Tablets'],
        summary: 'Obtener una tablet por su id_tablet',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' }, description: 'ID numérico de la tablet (id_tablet)' }
        ],
        responses: {
          200: { description: 'Tablet encontrada' },
          404: { description: 'Tablet no encontrada' }
        }
      },
      put: {
        tags: ['Tablets'],
        summary: 'Actualizar una tablet por su id_tablet',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' }, description: 'ID numérico de la tablet' }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Tablet' }
            }
          }
        },
        responses: {
          200: { description: 'Tablet actualizada' },
          404: { description: 'Tablet no encontrada' }
        }
      },
      delete: {
        tags: ['Tablets'],
        summary: 'Eliminar una tablet por su id_tablet',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' }, description: 'ID numérico de la tablet' }
        ],
        responses: {
          200: { description: 'Tablet eliminada' },
          404: { description: 'Tablet no encontrada' }
        }
      }
    }
  }
};

module.exports = swaggerDocument;