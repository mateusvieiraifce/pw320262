const User = require("../models/User")
const bycrit = require("bcryptjs")
const jwt = require('jsonwebtoken')
const SECRET ="MALHADAO"

exports.findByName = async (req, res) => {
    
    let page = 1

    let limit = 5

    if (req.query.page) {
        page = parseInt(req.query.page);//Math.max( || 1, 1);
    }
    if (req.query.limit) {
        limit = parseInt(req.query.limit)
    }
    var nome = req.body.params.nome || '';

    const offset = (page - 1) * limit;

    User.findAndCountAll({ limit, offset, 
        where: { nome: { [require('sequelize').Op.like]: `%${nome}%` } } }).then(({ count, rows }) => {
        return res.status(200).json({
            users: rows,
            pagination: {
                page,
                limit,
                total: count,
                totalPages: Math.ceil(count / limit)
            }
        });
    }).catch((e) => {
        const ret = {
            msg: "Erro no banco de dados",
            exp: e,
        }
        return res.status(500).json(ret);
    })
}

exports.findAll = async (req, res) => {

    let page = 1

    let limit = 5

    if (req.query.page) {
        page = parseInt(req.query.page);//Math.max( || 1, 1);
    }
    if (req.query.limit) {
        limit = parseInt(req.query.limit)
    }

    const offset = (page - 1) * limit;

    User.findAndCountAll({ limit, offset }).then(({ count, rows }) => {
        return res.status(200).json({
            users: rows,
            pagination: {
                page,
                limit,
                total: count,
                totalPages: Math.ceil(count / limit)
            }
        });
    }).catch((e) => {
        const ret = {
            msg: "Erro no banco de dados",
            exp: e,
        }
        return res.status(500).json(ret);
    })
}

exports.findById = async (req, res) => {

    const { id } = req.params;
    console.log(id)
    User.findByPk(id).then((user) => {
        if (!user) {
            return res.status(404).json({ msg: "Usuario não encontrado" });
        } else {
            return res.status(200).json(user);
        }
    }).catch((e) => {
        const ret = {
            msg: "Erro no banco de dados",
            exp: e,
        }
        return res.status(500).json(ret);
    })
}

exports.delete = async (req, res) => {
    const { id } = req.params;
    console.log(id)
    User.findByPk(id).then((user) => {
        if (!user) {
            return res.status(404).json({ msg: "Usuario não encontrado" });
        } else {
            User.destroy({
                where: {
                    id
                }
            }).then(() => {
                return res.status(200).json({ msg: "Usuario deletado com sucesso" });
            }).catch((e) => {
                const ret = {
                    msg: "Erro no banco de dados",
                    exp: e,
                }
                return res.status(500).json(ret);
            })
        }
    }).catch((e) => {
        const ret = {
            msg: "Erro no banco de dados",
            exp: e,
        }
        return res.status(500).json(ret);
    })
}

exports.create = async (req, res) => {

    console.log(req.body);
    if (!req.body) {
        return res.status(400).json({ error: 'Body is required' });
    }

    const { nome, login, password } = req.body;


    let filedsNOTVALID = [];
    for (const field of ['nome', 'login', 'password']) {
        if (!req.body[field]) {
            filedsNOTVALID.push(field);
        }
    }

    if (filedsNOTVALID.length > 0) {
        return res.status(400).json({ error: `Fields not valid: ${filedsNOTVALID.join(', ')}` });
    }

    let ab = {
        msg: `Operação realizada com sucesso`,
        status: 200
    };
    bycrit.hash(password, 10).then((password) => {
        console.log(password);

        User.create({
            nome,
            login,
            password,
        }).then(() => {
            return res.status(201).json(ab);
        }).catch((e) => {
            ab.msg = e;
            return res.status(500).json(ab);
        });

    });


}

exports.update = async (req, res) => {
    const { id } = req.params;

    if (!req.body) {
        return res.status(400).json({ error: 'Body is required' });
    }

    const { nome, login, password } = req.body;


    let filedsNOTVALID = [];
    for (const field of ['nome', 'login', 'password']) {
        if (!req.body[field]) {
            filedsNOTVALID.push(field);
        }
    }

    if (filedsNOTVALID.length > 0) {
        return res.status(400).json({ error: `Fields not valid: ${filedsNOTVALID.join(', ')}` });
    }


    User.findByPk(id).then((user) => {
        if (!user) {
            return res.status(404).json({ msg: "Usuario não encontrado" });
        } else {

            user.nome = nome;
            user.login = login;
            user.password = password;

            user.save().then(() => {
                return res.status(200).json({ msg: "Usuario atualizado com sucesso" });
            }).catch((e) => {
                return res.status(500).json(user);
            })

        }
    }).catch((e) => {
        const ret = {
            msg: "Erro no banco de dados",
            exp: e,
        }
        return res.status(500).json(ret);
    })

}


exports.login = async (req, res) => {
    if (!req.body) {
        return res.status(400).json({ error: 'Body is required' });
    }

     console.log("aqui");

    const { login, password } = req.body;
    console.log(login, password)

    let filedsNOTVALID = [];
    for (const field of ['login', 'password']) {
        if (!req.body[field]) {
            filedsNOTVALID.push(field);
        }
    }

    if (filedsNOTVALID.length > 0) {
        return res.status(400).json({ error: `Fields not valid: ${filedsNOTVALID.join(', ')}` });
    }


    User.findOne({
        where: {
            login,
        }
    }).then((user) => {
        console.log(user)
        if (user) {
            if (!bycrit.compareSync(password, user.password)) {
                return res.status(401).send({ ms: "senha inválida" }, 400);
            }else{
                const token = jwt.sign({id: user.id}, SECRET,{ expiresIn:"1h"});
                return res.send({ token: token }, 200)
                //return res.status(200).json(jsonfy);
            }
            
        } else {
            return res.status(404).json({ msg: "Usuario não encontrado" });
        }
    }).catch((e) => {
        const ret = {
            msg: "Erro no banco de dados",
            exp: e,
        }
        return res.status(500).json(ret);
    })

}